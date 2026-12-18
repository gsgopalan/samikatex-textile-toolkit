import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../src/core/gsm.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)), `${a} != ${b}`);
test('independent SI mass balance and inverse calculations',()=>{
 for(const l of [0.01,0.762,1,10,1000]) for(const w of [0.1,1.524,2]) for(const density of [50,470,800]){
  const area=l*w, grams=area*density, kg=grams/1000;
  near(g.gsmFromArea(grams,area),density);
  near(g.gsmFromDimensions(grams,l,w),density);
  near(g.weightKg(l,w,density),kg);
  near(g.lengthM(kg,w,density),l);
  near(g.widthM(kg,l,density),w);
  near(g.totalWeightKg(l,w,density,17),kg*17);
  assert.equal(g.quantityFromWeight(kg*17.5,l,w,density),17);
 }
});
test('imperial reference: exact inch and pound definitions',()=>{
 const inch=0.0254, pound=0.45359237;
 near(g.weightKg(30*inch,60*inch,500),0.580644);
 near(g.gsmFromDimensions(pound*1000,36*inch,36*inch),542.4919595981168);
});
test('unequal zones conserve mass',()=>{
 near(g.weightedGsm([{areaM2:0.3,gsm:400},{areaM2:0.7,gsm:500}]),470);
 near(g.weightedGsm([{areaM2:2,gsm:100},{areaM2:3,gsm:200},{areaM2:5,gsm:400}]),280);
});
test('invalid domains and integer boundaries',()=>{
 for(const v of [0,-1,NaN,Infinity,-Infinity,null,undefined,'2']){
  for(const fn of [()=>g.gsmFromArea(v,1),()=>g.gsmFromDimensions(1,v,1),()=>g.weightKg(1,v,500),()=>g.lengthM(v,1,500),()=>g.widthM(1,1,v),()=>g.quantityFromWeight(v,1,1,500),()=>g.weightedGsm([{areaM2:1,gsm:v}])]) assert.throws(fn,RangeError);
 }
 for(const q of [0,-1,1.5,Infinity,Number.MAX_SAFE_INTEGER+1]) assert.throws(()=>g.totalWeightKg(1,1,500,q),RangeError);
 assert.equal(g.quantityFromWeight(0.49,1,1,500),0);
 assert.equal(g.quantityFromWeight(0.5,1,1,500),1);
 assert.throws(()=>g.quantityFromWeight(Number.MAX_VALUE,1,1,500),RangeError);
 assert.throws(()=>g.weightKg(Number.MAX_VALUE,2,500),RangeError);
});

test('whole-piece boundaries with binary-exact mass',()=>{
 for(const n of [1,2,3,10,100,1000000]){
  const mass=n*0.5;
  assert.equal(g.quantityFromWeight(mass,1,1,500),n);
  assert.equal(g.quantityFromWeight(mass-0.000001,1,1,500),n-1);
  assert.equal(g.quantityFromWeight(mass+0.000001,1,1,500),n);
 }
});
test('decimal mass boundary is exact',()=>{
 const piece=g.weightKg(1,1,300);
 for(const mass of [0.3,0.6,0.9,1.2,3,30]){
  const q=g.quantityFromWeight(mass,1,1,300);
  assert.ok(q*piece<=mass+Number.EPSILON*Math.max(1,mass));
  assert.equal(q,Math.round(mass/0.3));
 }
});

test('decimal floor does not round up a genuine shortfall',()=>{assert.equal(g.quantityFromWeight(0.8999999999999999,1,1,300),2);assert.equal(g.quantityFromWeight(0.9,1,1,300),3);});
