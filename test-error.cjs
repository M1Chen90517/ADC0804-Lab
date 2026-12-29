const {measure,sweep}=require('./error.js');
const assert=require('node:assert/strict');
const near=(a,b)=>assert(Math.abs(a-b)<1e-10);
for(const span of [5,2.56]){
  const {rows,rms5,rms8}=sweep(span),d=span/256;
  assert.equal(rows.length,4097);assert(rms8<rms5);
  for(const [i,r] of rows.entries()){
    const n=Math.min(255,Math.floor((i+8)/16));
    assert.equal(r.code,n);assert.equal(r.group,n>>3);
    near(r.error8,d*(n-i/16));
    assert(r.input>=r.low&&(r.input<r.high||r.input===span));
    near(r.midpoint-r.low,r.high-r.midpoint);
    near(r.midpoint-r.input,r.error5);
    if(i<4088)assert(Math.abs(r.error8)<=d/2+1e-12);
  }
  near(rows.at(-1).error8,-d);
  near(rows.at(-1).error5,-4.25*d);
  near(rows[0].error5,3.75*d);
  near(rows[2048].error8,0);near(rows[2048].error5,3.5*d);
}
for(const v of [NaN,-1,6])assert.throws(()=>measure(v,5));
console.log('PASS | 8194 samples, group intervals, signed errors, clipping and RMS order');
