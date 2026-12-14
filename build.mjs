import {build} from 'esbuild'
import {copyFileSync} from 'node:fs'
const fred='node_modules/@fontsource-variable/fredoka'
const thai='node_modules/@fontsource/mitr'
copyFileSync(fred+'/files/fredoka-latin-wght-normal.woff2','public/fredoka.woff2')
for(const weight of [400,500,600,700])copyFileSync(thai+'/files/mitr-thai-'+weight+'-normal.woff2','public/mitr-'+weight+'.woff2')
copyFileSync(fred+'/LICENSE','public/fredoka.license.txt')
copyFileSync(thai+'/LICENSE','public/mitr.license.txt')
copyFileSync('node_modules/three/LICENSE','public/three.license.txt')
await build({entryPoints:['src/main.js'], outfile:'public/reo.js', bundle:true, minify:true,
  loader:{'.glb':'binary'}, target:'es2020', legalComments:'eof'})
