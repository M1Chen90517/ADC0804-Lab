const assert=require('node:assert/strict');
const {driveBCD:f}=require('./bcdout');
for(let k=0;k<=255;k++)for(const d of [255,256])for(const mode of [false,true]){
 const r=f(k,d,mode),v=(mode?Math.round:Math.floor)(k*50/d);
 assert.equal(r.display,(v/10).toFixed(1));
 assert.match(r.a+r.b,/^[01]{8}$/);
 assert.equal(parseInt(r.a,2)*10+parseInt(r.b,2),v);
 assert.ok(parseInt(r.b,2)<=9);
}
assert.equal(f(50,255,true).display,'1.0');
assert.equal(f(255,256,false).display,'4.9');
assert.equal(f(64,256,true).display,'1.3');
for(const k of [-1,256,4.5,NaN])assert.throws(()=>f(k,255,true));
console.log('1024 BCD conversions OK');
