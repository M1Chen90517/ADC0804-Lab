const {convert,check}=require('./adc');
const assert=require('node:assert/strict');
let count=0;
for(const span of [5,2.56]){
 const d=span/256;
 for(let i=0;i<256;i++){
  const a=convert(i*d,span);
  assert.equal(a.code,i);assert.equal(a.group,Math.floor(i/8));assert.equal(a.steps.length,8);
  assert(a.low<=i*d&&a.high>i*d);count++;
  if(i>0)for(const sign of [-1,0,1]){
   assert.equal(convert((i-.5+sign*.0001)*d,span).code,sign<0?i-1:i);count++;
  }
 }
 assert.equal(convert(span,span).code,255);
 for(const mode of ['5','8']){
  const max=2**Number(mode)-1;
  assert.deepEqual(check('0,0\n'+span+','+max+'\n0,2',span,mode).map(x=>x.pass),[true,true,false]);
  for(const bad of ['','0,','-1,2','1,1.1','1,'+(max+1)])assert.throws(()=>check(bad,span,mode));
 }
}
console.log('PASS',count,'centres and threshold cases + full scale and batch checks');
