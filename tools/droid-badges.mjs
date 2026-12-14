// Optional offline artwork build. Uses the same mesh and palette as the field.
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const {outputFiles}=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    import * as T from 'three'
    import {prism} from './src/droid-view.js'
    import {paintPrism} from './src/prism.js'
    import {droidColors} from './src/droid.js'
    import {light} from './src/light.js'
    window.badges=async()=>{
      const size=224, sheet=document.createElement('canvas')
      sheet.width=size*droidColors.length
      sheet.height=size
      const ctx=sheet.getContext('2d')
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
      renderer.setSize(size*2,size*2)
      const scene=new T.Scene(), camera=new T.OrthographicCamera(-.6,.6,.6,-.6,.1,10)
      camera.position.set(1.35,1.3,5)
      camera.lookAt(0,0,0)
      light(scene)
      const model=await prism()
      for(const part of model.children)part.material=part.material.clone()
      scene.add(model)
      for(let i=0;i<droidColors.length;i++){
        paintPrism(model,i)
        renderer.render(scene,camera)
        ctx.drawImage(renderer.domElement,size*i,0,size,size)
      }
      return sheet.toDataURL()
    }`},
  bundle:true,write:false,loader:{'.glb':'binary'}
})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.addScriptTag({content:outputFiles[0].text})
  const data=await page.evaluate(()=>window.badges())
  writeFileSync('public/droid-prism.png',Buffer.from(data.split(',')[1],'base64'))
}finally{
  await browser.close()
}
