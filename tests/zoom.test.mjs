import './helpers.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraScale,defaultZoom,snapZoom,zoomStep} from '../src/zoom.js'

test('field zoom keeps the former 80% view at reset and stops after three steps either way',()=>{
  assert.equal(defaultZoom,100)
  assert.equal(cameraScale(defaultZoom),.8)
  assert.deepEqual([-4,-3,-2,-1,0,1,2,3,4].map(i=>snapZoom(defaultZoom+i*zoomStep)),
    [40,40,60,80,100,120,140,160,160])
  assert.deepEqual([40,160].map(cameraScale),[.32,1.28])
  assert.deepEqual([68.5,111.3,158].map(snapZoom),[60,120,160])
})
