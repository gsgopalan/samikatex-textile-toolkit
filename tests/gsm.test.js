import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../src/core/gsm.js';
test('eight utility examples',()=>{
 assert.equal(g.gsmFromDimensions(500,2,0.5),500);
 assert.equal(g.gsmFromArea(5,0.01),500);
 assert.equal(g.weightKg(2,1,500),1);
 assert.equal(g.lengthM(1,1,500),2);
 assert.equal(g.widthM(1,2,500),1);
 assert.equal(g.totalWeightKg(2,1,500,10),10);
 assert.equal(g.quantityFromWeight(10.5,2,1,500),10);
 assert.equal(g.weightedGsm([{areaM2:3,gsm:400},{areaM2:7,gsm:500}]),470);
});
test('invalid inputs and insufficient weight',()=>{
 for(const v of [0,-1,NaN,Infinity,'1',null]) assert.throws(()=>g.weightKg(v,1,500),RangeError);
 assert.throws(()=>g.gsmFromArea(5,0),RangeError);
 assert.throws(()=>g.totalWeightKg(2,1,500,1.5),RangeError);
 assert.throws(()=>g.weightedGsm([]),RangeError);
 assert.equal(g.quantityFromWeight(0.5,2,1,500),0);
});
