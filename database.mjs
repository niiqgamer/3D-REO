import {DatabaseSync} from 'node:sqlite'
import {mkdirSync,readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {elements} from './src/elements.js'
import {catalog,starter,families} from './src/catalog.js'
// Monster HP before toughness, used to upgrade untouched rows only.
const legacyHP=m=>Math.round(families[m.species][4]*(m.elite?2.35:1))
import {stockItems,autoSettings} from './src/field.js'
import {starterStock} from './src/droid.js'
import {nests,deposits} from './src/world.js'

export function openWorld(directory=process.env.REO_DATA||'data'){
  mkdirSync(directory,{recursive:true})
  const db=new DatabaseSync(join(directory,'reo.sqlite'))
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS maps(id INTEGER PRIMARY KEY,name TEXT UNIQUE);
    CREATE TABLE IF NOT EXISTS zones(id INTEGER PRIMARY KEY,name TEXT UNIQUE,terrain TEXT,level INTEGER);
    CREATE TABLE IF NOT EXISTS items(id INTEGER PRIMARY KEY,name TEXT UNIQUE,description TEXT,stat TEXT,value REAL,slot TEXT);
    CREATE TABLE IF NOT EXISTS skills(id INTEGER PRIMARY KEY,name TEXT UNIQUE,base INTEGER,growth INTEGER,scaling INTEGER,cooldown REAL CHECK(cooldown>0),stat TEXT,max_rank INTEGER);
    CREATE TABLE IF NOT EXISTS quests(id INTEGER PRIMARY KEY,name TEXT,objective TEXT,goal INTEGER CHECK(goal>0),xp INTEGER,field TEXT);
    CREATE TABLE IF NOT EXISTS monsters(id INTEGER PRIMARY KEY,name TEXT,zone INTEGER REFERENCES zones(id),species INTEGER,elite INTEGER CHECK(elite IN(0,1)),level INTEGER,hp INTEGER CHECK(hp>0),attack INTEGER,xp INTEGER,respawn REAL,drop_id INTEGER REFERENCES items(id),UNIQUE(species,elite));
    CREATE TABLE IF NOT EXISTS drops(id INTEGER PRIMARY KEY,monster INTEGER REFERENCES monsters(id),item INTEGER REFERENCES items(id),chance REAL CHECK(chance BETWEEN 0 AND 100),UNIQUE(monster,item));
    CREATE TABLE IF NOT EXISTS spawns(id INTEGER PRIMARY KEY,x REAL,z REAL,monster INTEGER REFERENCES monsters(id));
    CREATE TABLE IF NOT EXISTS deposits(id INTEGER PRIMARY KEY,x REAL,z REAL,item INTEGER REFERENCES items(id));
    CREATE TABLE IF NOT EXISTS players(token TEXT PRIMARY KEY,name TEXT,lv INTEGER,xp INTEGER,sp INTEGER,suit INTEGER,skin INTEGER,hairId INTEGER,research INTEGER,kills INTEGER,updated_at TEXT);
    CREATE TABLE IF NOT EXISTS field_state(player TEXT PRIMARY KEY REFERENCES players(token) ON DELETE CASCADE,skillLevel INTEGER,skillExp INTEGER,tent INTEGER,worldUntil INTEGER,config TEXT,offlineSince INTEGER,party TEXT,guild TEXT);
    CREATE TABLE IF NOT EXISTS storage(player TEXT REFERENCES players(token) ON DELETE CASCADE,item INTEGER REFERENCES items(id),amount INTEGER CHECK(amount>=0),PRIMARY KEY(player,item));
    CREATE TABLE IF NOT EXISTS announcements(id INTEGER PRIMARY KEY,channel TEXT CHECK(channel IN ('gm','system','announcement')),message TEXT,created_at INTEGER);
    CREATE TABLE IF NOT EXISTS inventory(player TEXT REFERENCES players(token) ON DELETE CASCADE,item INTEGER REFERENCES items(id),amount INTEGER CHECK(amount>=0),equipped INTEGER,PRIMARY KEY(player,item));
    CREATE TABLE IF NOT EXISTS player_skills(player TEXT REFERENCES players(token) ON DELETE CASCADE,skill INTEGER REFERENCES skills(id),rank INTEGER,PRIMARY KEY(player,skill));
    CREATE TABLE IF NOT EXISTS player_stats(player TEXT REFERENCES players(token) ON DELETE CASCADE,stat TEXT,value INTEGER CHECK(value>=1),PRIMARY KEY(player,stat));
    CREATE TABLE IF NOT EXISTS player_quests(player TEXT REFERENCES players(token) ON DELETE CASCADE,quest INTEGER REFERENCES quests(id),completed INTEGER,PRIMARY KEY(player,quest));

  `)
  const columns=db.prepare('PRAGMA table_info(players)').all().map(c=>c.name)
  atomic(()=>{
    // V3 saves named the wallet after Scandium and Yttrium.
    for(const [old,field] of [['scandium','bytes'],['yttrium','tokens']])if(columns.includes(old)&&!columns.includes(field)){
      db.exec('ALTER TABLE players RENAME COLUMN '+old+' TO '+field)
      columns[columns.indexOf(old)]=field
    }
    for(const field of ['job','haircut','faceId','fashion','issued','bytes','tokens','eyeColor'])if(!columns.includes(field))
      db.exec('ALTER TABLE players ADD COLUMN '+field+' INTEGER NOT NULL DEFAULT 0')
    // AI-Droid settings, model and battery are one JSON document per player.
    if(!db.prepare('PRAGMA table_info(field_state)').all().some(c=>c.name==='droid'))
      db.exec('ALTER TABLE field_state ADD COLUMN droid TEXT')
    const element="TEXT CHECK(element IN ('"+Object.keys(elements).join("','")+"'))"
    for(const [table,fields] of Object.entries({
      monsters:{nocturnal:'INTEGER',element:element+" NOT NULL DEFAULT 'neutral'"},
      skills:{role:'TEXT',cost:'INTEGER',element},items:{category:'TEXT',cooldown:'REAL',element}
    })){
      const known=db.prepare('PRAGMA table_info('+table+')').all().map(r=>r.name)
      for(const [key,type] of Object.entries(fields))if(!known.includes(key)){
        db.exec('ALTER TABLE '+table+' ADD COLUMN '+key+' '+type)
        const fill=db.prepare('UPDATE '+table+' SET '+key+'=? WHERE id=?')
        for(const row of catalog[table])fill.run(row[key],row.id)
      }
    }
    if(db.prepare('PRAGMA user_version').get().user_version<5)db.exec('PRAGMA user_version=5')
  })
  migrateToughness()
  const statement=new Map()
  function sql(q){
    if(!statement.has(q))statement.set(q,db.prepare(q))
    return statement.get(q)
  }
  function atomic(fn){
    db.exec('BEGIN IMMEDIATE')
    try{fn();db.exec('COMMIT')}catch(err){db.exec('ROLLBACK');throw err}
  }
  function migrateToughness(){
    if(db.prepare('PRAGMA user_version').get().user_version>=6)return
    atomic(()=>{
      const fix=db.prepare('UPDATE monsters SET hp=? WHERE id=? AND hp=?')
      for(const m of catalog.monsters)fix.run(m.hp,m.id,legacyHP(m))
      db.exec('PRAGMA user_version=6')
    })
  }
  const content={}
  const tables={maps:catalog.maps,zones:catalog.zones,items:catalog.items,skills:catalog.skills,quests:catalog.quests,monsters:catalog.monsters,drops:catalog.drops,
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
  }),deposits:content.deposits.map(p=>[p.x,p.z,p.item])}
  const exists=key=>!!sql('SELECT 1 FROM players WHERE token=?').get(key)
  function save(key,p){
    atomic(()=>{
      sql("INSERT OR REPLACE INTO players(token,name,lv,xp,sp,suit,skin,hairId,research,kills,updated_at,job,haircut,faceId,issued,bytes,tokens,fashion,eyeColor) VALUES(?,?,?,?,?,?,?,?,?,?,datetime('now'),?,?,?,?,?,?,?,?)")
        .run(key,p.name,p.lv,p.xp,p.sp,p.suit,p.skin,p.hairId,p.research,p.kills??0,p.job??0,p.haircut??0,p.faceId??0,Number(!!p.issued),p.bytes??0,p.tokens??0,p.fashion??0,p.eyeColor??0)
      const put=sql('INSERT INTO inventory VALUES(?,?,?,?)')
      for(const id of p.owned??Array.from({length:11},(_,i)=>i))put.run(key,id,1,Number((p.gear??starter).includes(id)))
      put.run(key,12,p.stone,0)
      put.run(key,13,p.cores??0,0)
      // Only stack items the player has held get a row, so a save reads back unchanged.
      for(const id of stockItems){
        const n=p.stock?.[id]??starterStock[id]
        if(n!=null)put.run(key,id,n,0)
      }
      for(const [id,n] of Object.entries(p.vault??{}))if(n)sql('INSERT INTO storage VALUES(?,?,?)').run(key,+id,n)
      sql('INSERT INTO field_state(player,skillLevel,skillExp,tent,worldUntil,config,offlineSince,party,guild,droid) VALUES(?,?,?,?,?,?,?,?,?,?)')
        .run(key,p.skillLevel??1,p.skillExp??0,p.tent??0,p.worldUntil??0,JSON.stringify(p.config??autoSettings()),p.offlineSince??0,p.party??'',p.guild??'',p.droid?JSON.stringify(p.droid):null)
      p.ranks.forEach((rank,id)=>sql('INSERT INTO player_skills VALUES(?,?,?)').run(key,id,rank))
      for(const [stat,value] of Object.entries(p.stats??{}))if(Number.isInteger(value))sql('INSERT INTO player_stats VALUES(?,?,?)').run(key,stat,value)
      ;(p.cleared??[p.research,0,0]).forEach((count,id)=>sql('INSERT INTO player_quests VALUES(?,?,?)').run(key,id,count))
    })
  }
  function read(key){
    const player=sql('SELECT name,lv,xp,sp,suit,skin,hairId,research,kills,job,haircut,faceId,issued,bytes,tokens,fashion,eyeColor FROM players WHERE token=?').get(key)
    if(!player)return {}
    const rows=sql('SELECT * FROM inventory WHERE player=? ORDER BY item').all(key)
    const field=sql('SELECT skillLevel,skillExp,tent,worldUntil,config,offlineSince,party,guild,droid FROM field_state WHERE player=?').get(key)
    const vault=Object.fromEntries(sql('SELECT item,amount FROM storage WHERE player=?').all(key).map(r=>[r.item,r.amount]))
    const stock=Object.fromEntries(rows.filter(r=>stockItems.includes(r.item)).map(r=>[r.item,r.amount]))
    return {...player,...field,config:field?JSON.parse(field.config):null,droid:field?.droid?JSON.parse(field.droid):null,stock,vault,issued:!!player.issued,owned:rows.filter(r=>data.items[r.item]?.slot&&r.amount).map(r=>r.item),
      gear:rows.filter(r=>r.equipped).map(r=>r.item),stone:rows.find(r=>r.item===12)?.amount??0,cores:rows.find(r=>r.item===13)?.amount??0,
      ranks:sql('SELECT rank FROM player_skills WHERE player=? ORDER BY skill').all(key).map(r=>r.rank),
      stats:Object.fromEntries(sql('SELECT stat,value FROM player_stats WHERE player=?').all(key).map(r=>[r.stat,r.value])),
      cleared:sql('SELECT completed FROM player_quests WHERE player=? ORDER BY quest').all(key).map(r=>r.completed)}
  }
  for(const file of readdirSync(directory)){
    if(!/^[a-f0-9]{48}\.json$/.test(file))continue
    const key=file.slice(0,-5)
    if(!exists(key))save(key,JSON.parse(readFileSync(join(directory,file),'utf8')))
  }
  let lastAnnouncement=sql('SELECT COALESCE(MAX(id),0) AS id FROM announcements').get().id
  function announcements(){
    const rows=sql('SELECT id,channel,message AS text FROM announcements WHERE id>? ORDER BY id').all(lastAnnouncement)
    if(rows.length)lastAnnouncement=rows.at(-1).id
    return rows.map(({channel,text})=>({kind:'chat',channel,text}))
  }
  return {data,exists,read,save,announcements,close:()=>db.close()}
}
