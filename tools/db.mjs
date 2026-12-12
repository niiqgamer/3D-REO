import {DatabaseSync} from 'node:sqlite'
import {join} from 'node:path'
import {openWorld} from '../database.mjs'

// Local operator tool. Only expose gameplay definitions and selected balance fields.
const tables={
  zones:['level'],items:['value'],skills:['base','growth','scaling','cooldown','max_rank'],
  quests:['goal','xp'],monsters:['level','hp','attack','xp','respawn'],spawns:[],deposits:[]
}
const [table,key,field,value]=process.argv.slice(2)
const dir=process.env.REO_DATA||'data'
const world=openWorld(dir)
world.close()
const db=new DatabaseSync(join(dir,'reo.sqlite'))
try{
  if(!table){
    console.table(Object.keys(tables).map(name=>({table:name,rows:db.prepare('SELECT COUNT(*) AS n FROM '+name).get().n,editable:tables[name].join(', ')})))
  }else{
    if(!Object.hasOwn(tables,table))throw new Error('Unknown content table')
    const id=Number(key)
    if(key!==undefined&&(!Number.isInteger(id)||id<0))throw new Error('Invalid id')
    if(field!==undefined){
      const v=Number(value)
      const fractional=['cooldown','respawn'].includes(field)
      const min=fractional?.1:['goal','hp','level','max_rank'].includes(field)?1:0
      if(!tables[table].includes(field)||!Number.isFinite(v)||v<min||v>100000||(!fractional&&!Number.isInteger(v)))
        throw new Error('Invalid balance field or value')
      const result=db.prepare('UPDATE '+table+' SET '+field+'=? WHERE id=?').run(v,id)
      if(result.changes!==1)throw new Error('Unknown id')
      console.log('Saved. Restart the game server to apply the change.')
    }
    console.table(key===undefined?db.prepare('SELECT * FROM '+table+' ORDER BY id').all()
      :db.prepare('SELECT * FROM '+table+' WHERE id=?').all(id))
  }
}finally{db.close()}
