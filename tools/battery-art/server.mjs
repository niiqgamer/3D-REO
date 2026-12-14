// Local helper: serves the battery render page and writes the PNGs it posts into the project.
import {createServer} from 'node:http'
import {readFile,writeFile} from 'node:fs/promises'
import {join,extname} from 'node:path'

const [project,port=3041]=process.argv.slice(2)
const here=import.meta.dirname
const types={'.js':'text/javascript','.html':'text/html'}
createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://x')
    if(req.method==='POST'&&url.pathname.startsWith('/save/')){
      const name=url.pathname.slice(6)
      if(!/^[a-z-]+$/.test(name))throw new Error('bad name')
      const chunks=[];for await(const c of req)chunks.push(c)
      const file=join(project,'public','item-'+name+'.png')
      await writeFile(file,Buffer.from(Buffer.concat(chunks).toString(),'base64'))
      res.end('saved '+file);return
    }
    const file=url.pathname==='/'?join(here,'render.html'):url.pathname.startsWith('/three/')?join(project,'node_modules','three',url.pathname.slice(7)):null
    if(!file)throw new Error('not found')
    res.setHeader('content-type',types[extname(file)]??'application/octet-stream')
    res.end(await readFile(file))
  }catch(e){res.statusCode=404;res.end(String(e))}
}).listen(port,'127.0.0.1',()=>console.log('cells on',port))
