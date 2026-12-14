import {build} from 'esbuild'
import {mkdirSync,writeFileSync} from 'node:fs'
import {exportModel} from './export.js'

// GLTFExporter uses the browser FileReader contract for its two binary blobs.
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer()
    this.onloadend()
  }
}
mkdirSync('models',{recursive:true})
mkdirSync('checks',{recursive:true})
if(process.argv.includes('--body')){
  for(let lod=0;lod<3;lod++){
    const model=await exportModel(lod,{baseOnly:true,gear:[]},'REO_Master_Base_V01')
    writeFileSync('models/'+model.name,new Uint8Array(model.bytes))
    console.log(model.name,model.triangles,'triangles',model.bones,'bones')
  }
  for(let fashion=0;fashion<4;fashion++){
    const model=await exportModel(0,{fashion,suit:fashion},'Fashion_'+fashion)
    writeFileSync('checks/'+model.name,new Uint8Array(model.bytes))
  }
  process.exit(0)
}
for(let lod=0;lod<3;lod++){
  const {bytes,name,triangles,modules,bones}=await exportModel(lod)
  writeFileSync('models/'+name,new Uint8Array(bytes))
  console.log(name,triangles,'triangles,',modules,'modules,',bones,'bones')
}
await build({entryPoints:['tools/studio.js'],bundle:true,minify:true,outfile:'checks/export.bundle.js'})
writeFileSync('checks/export.html','<!doctype html><meta charset="utf-8"><title>REO Master Explorer</title><body style="margin:0"><script src="export.bundle.js"></script></body>')
console.log('Open checks/export.html for the turntable and pose viewer.')
