import test from 'node:test'
import assert from 'node:assert/strict'
import * as model from './engine.mjs'
test('switch boundary',()=>assert.ok(model.classify([1,60,2,20],'switch')))
test('prior final third excluded',()=>assert.ok(!model.classify([67,30,78,30],'inside')))
test('both half-spaces',()=>{for(const y of [33,67])assert.ok(model.classify([34,45,79,y],'inside'))})
