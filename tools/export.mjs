import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
await build({entryPoints:['tools/export.js'],bundle:true,minify:true,outfile:'checks/export.bundle.js'})
writeFileSync('checks/export.html','<!doctype html><meta charset="utf-8"><title>REO-3D-V3</title><body><pre></pre><script src="export.bundle.js"></script></body>')
console.log('Open checks/export.html and choose Full GLB or Mobile GLB.')
