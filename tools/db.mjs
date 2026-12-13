import {DatabaseSync} from 'node:sqlite'
import {join} from 'node:path'
import {openWorld} from '../database.mjs'
import {elements} from '../src/elements.js'

// Local operator tool. Only expose gameplay definitions and selected balance fields.
const tables={
  maps:[],drops:['chance'],zones:['level'],items:['value','cooldown','element'],skills:['element','cost','base','growth','scaling','cooldown','max_rank'],
  quests:['goal','xp'],monsters:['element','nocturnal','level','hp','attack','xp','respawn'],spawns:[],deposits:[]
}
const [table,key,field,value]=process.argv.slice(2)
const dir=process.env.REO_DATA||'data'
const world=openWorld(dir)
world.close()
const db=new DatabaseSync(join(dir,'reo.sqlite'))
try{
  if(table==='announce'){
    if(!['gm','system','announcement'].includes(key)||!field?.trim())throw new Error('Expected channel and message')
    db.prepare('INSERT INTO announcements(channel,message,created_at) VALUES(?,?,?)').run(key,field.trim().slice(0,240),Date.now())
    console.log('Queued for connected players.')
  }else if(table==='group'){
    if(!['party','guild'].includes(field)||!key||!value||value.length>30)throw new Error('Expected name, party or guild, and group name or -')
    const rows=db.prepare('SELECT token FROM players WHERE name=?').all(key)
    if(rows.length!==1)throw new Error('Player name must be unique')
    if(!db.prepare('UPDATE field_state SET '+field+'=? WHERE player=?').run(value==='-'?'':value,rows[0].token).changes)throw new Error('Player must log in once first')
    console.log('Group saved. Reconnect to apply.')
  }else if(!table){
    console.table(Object.keys(tables).map(name=>({table:name,rows:db.prepare('SELECT COUNT(*) AS n FROM '+name).get().n,editable:tables[name].join(', ')})))
  }else{
    if(!Object.hasOwn(tables,table))throw new Error('Unknown content table')
    const id=Number(key)
    if(key!==undefined&&(!Number.isInteger(id)||id<0))throw new Error('Invalid id')
    if(field!==undefined){
      if(!tables[table].includes(field))throw new Error('Invalid balance field')
      const v=field==='element'?value:Number(value)
      if(field==='element'){
        if(!Object.hasOwn(elements,v)||!db.prepare('SELECT element FROM '+table+' WHERE id=?').get(id)?.element)
          throw new Error('Choose a monster, main weapon or attack skill and a valid element: '+Object.keys(elements).join(', '))
      }else{
        const fractional=['cooldown','respawn','chance'].includes(field)
        const min=field==='chance'?0:fractional?.1:['goal','hp','level','max_rank'].includes(field)?1:0
        if(!Number.isFinite(v)||v<min||v>(field==='nocturnal'?1:field==='chance'?100:100000)||(!fractional&&!Number.isInteger(v)))
          throw new Error('Invalid balance field or value')
      }
      const result=db.prepare('UPDATE '+table+' SET '+field+'=? WHERE id=?').run(v,id)
      if(result.changes!==1)throw new Error('Unknown id')
      console.log('Saved. Restart the game server to apply the change.')
    }
    console.table(key===undefined?db.prepare('SELECT * FROM '+table+' ORDER BY id').all()
      :db.prepare('SELECT * FROM '+table+' WHERE id=?').all(id))
  }
}finally{db.close()}
