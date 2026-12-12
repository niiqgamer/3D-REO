import {DatabaseSync} from 'node:sqlite'
import {mkdirSync,readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {catalog,starter} from './src/catalog.js'
import {nests,deposits} from './src/world.js'

export function openWorld(directory=process.env.REO_DATA||'data'){
  mkdirSync(directory,{recursive:true})
  const db=new DatabaseSync(join(directory,'reo.sqlite'))
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS zones(id INTEGER PRIMARY KEY,name TEXT UNIQUE,terrain TEXT,level INTEGER);
    CREATE TABLE IF NOT EXISTS items(id INTEGER PRIMARY KEY,name TEXT UNIQUE,description TEXT,stat TEXT,value REAL,slot TEXT);
    CREATE TABLE IF NOT EXISTS skills(id INTEGER PRIMARY KEY,name TEXT UNIQUE,base INTEGER,growth INTEGER,scaling INTEGER,cooldown REAL CHECK(cooldown>0),stat TEXT,max_rank INTEGER);
    CREATE TABLE IF NOT EXISTS quests(id INTEGER PRIMARY KEY,name TEXT,objective TEXT,goal INTEGER CHECK(goal>0),xp INTEGER,field TEXT);
    CREATE TABLE IF NOT EXISTS monsters(id INTEGER PRIMARY KEY,name TEXT,zone INTEGER REFERENCES zones(id),species INTEGER,elite INTEGER CHECK(elite IN(0,1)),level INTEGER,hp INTEGER CHECK(hp>0),attack INTEGER,xp INTEGER,respawn REAL,drop_id INTEGER REFERENCES items(id),UNIQUE(species,elite));
    CREATE TABLE IF NOT EXISTS spawns(id INTEGER PRIMARY KEY,x REAL,z REAL,monster INTEGER REFERENCES monsters(id));
    CREATE TABLE IF NOT EXISTS deposits(id INTEGER PRIMARY KEY,x REAL,z REAL,item INTEGER REFERENCES items(id));
    CREATE TABLE IF NOT EXISTS players(token TEXT PRIMARY KEY,name TEXT,lv INTEGER,xp INTEGER,sp INTEGER,suit INTEGER,skin INTEGER,hairId INTEGER,research INTEGER,kills INTEGER,updated_at TEXT);
    CREATE TABLE IF NOT EXISTS inventory(player TEXT REFERENCES players(token) ON DELETE CASCADE,item INTEGER REFERENCES items(id),amount INTEGER CHECK(amount>=0),equipped INTEGER,PRIMARY KEY(player,item));
    CREATE TABLE IF NOT EXISTS player_skills(player TEXT REFERENCES players(token) ON DELETE CASCADE,skill INTEGER REFERENCES skills(id),rank INTEGER,PRIMARY KEY(player,skill));
    CREATE TABLE IF NOT EXISTS player_quests(player TEXT REFERENCES players(token) ON DELETE CASCADE,quest INTEGER REFERENCES quests(id),completed INTEGER,PRIMARY KEY(player,quest));

  `)
  const columns=db.prepare('PRAGMA table_info(players)').all().map(c=>c.name)
  atomic(()=>{
    for(const field of ['job','haircut','faceId','issued','scandium','yttrium'])if(!columns.includes(field))
      db.exec('ALTER TABLE players ADD COLUMN '+field+' INTEGER NOT NULL DEFAULT 0')
    db.exec('PRAGMA user_version=2')
  })
  const statement=new Map()
  function sql(q){
    if(!statement.has(q))statement.set(q,db.prepare(q))
    return statement.get(q)
  }
  function atomic(fn){
    db.exec('BEGIN IMMEDIATE')
    try{fn();db.exec('COMMIT')}catch(err){db.exec('ROLLBACK');throw err}
  }
  const content={}
  const tables={zones:catalog.zones,items:catalog.items,skills:catalog.skills,quests:catalog.quests,monsters:catalog.monsters,
    spawns:nests.map(([x,z,s,e],id)=>({id,x,z,monster:s*2+e})),
    deposits:deposits.map(([x,z],id)=>({id,x,z,item:12}))}
  atomic(()=>{
    for(const [name,rows] of Object.entries(tables)){
      const insert=sql('INSERT INTO '+name+' ('+Object.keys(rows[0])+') VALUES ('+Object.keys(rows[0]).map(()=>'?')+') ON CONFLICT(id) DO NOTHING')
      for(const r of rows)insert.run(...Object.values(r))
      content[name]=sql('SELECT * FROM '+name+' ORDER BY id').all()
    }
  })
  const data={...content,nests:content.spawns.map(({x,z,monster})=>{
    const m=content.monsters[monster]
    return [x,z,m.species,m.elite]
  }),deposits:content.deposits.map(p=>[p.x,p.z])}
  const exists=key=>!!sql('SELECT 1 FROM players WHERE token=?').get(key)
  function save(key,p){
    atomic(()=>{
      sql("INSERT OR REPLACE INTO players(token,name,lv,xp,sp,suit,skin,hairId,research,kills,updated_at,job,haircut,faceId,issued,scandium,yttrium) VALUES(?,?,?,?,?,?,?,?,?,?,datetime('now'),?,?,?,?,?,?)")
        .run(key,p.name,p.lv,p.xp,p.sp,p.suit,p.skin,p.hairId,p.research,p.kills??0,p.job??0,p.haircut??0,p.faceId??0,Number(!!p.issued),p.scandium??0,p.yttrium??0)
      const put=sql('INSERT INTO inventory VALUES(?,?,?,?)')
      for(const id of p.owned??Array.from({length:11},(_,i)=>i))put.run(key,id,1,Number((p.gear??starter).includes(id)))
      put.run(key,12,p.stone,0)
      put.run(key,13,p.cores??0,0)
      p.ranks.forEach((rank,id)=>sql('INSERT INTO player_skills VALUES(?,?,?)').run(key,id,rank))
      ;(p.cleared??[p.research,0,0]).forEach((count,id)=>sql('INSERT INTO player_quests VALUES(?,?,?)').run(key,id,count))
    })
  }
  function read(key){
    const player=sql('SELECT name,lv,xp,sp,suit,skin,hairId,research,kills,job,haircut,faceId,issued,scandium,yttrium FROM players WHERE token=?').get(key)
    if(!player)return {}
    const rows=sql('SELECT * FROM inventory WHERE player=? ORDER BY item').all(key)
    return {...player,issued:!!player.issued,owned:rows.filter(r=>data.items[r.item]?.slot&&r.amount).map(r=>r.item),
      gear:rows.filter(r=>r.equipped).map(r=>r.item),stone:rows.find(r=>r.item===12)?.amount??0,cores:rows.find(r=>r.item===13)?.amount??0,
      ranks:sql('SELECT rank FROM player_skills WHERE player=? ORDER BY skill').all(key).map(r=>r.rank),
      cleared:sql('SELECT completed FROM player_quests WHERE player=? ORDER BY quest').all(key).map(r=>r.completed)}
  }
  for(const file of readdirSync(directory)){
    if(!/^[a-f0-9]{48}\.json$/.test(file))continue
    const key=file.slice(0,-5)
    if(!exists(key))save(key,JSON.parse(readFileSync(join(directory,file),'utf8')))
  }
  return {data,exists,read,save,close:()=>db.close()}
}
