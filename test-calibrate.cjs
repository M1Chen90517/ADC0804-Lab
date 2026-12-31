const assert = require('node:assert/strict');
const fit = require('./calibrate');
const {convert} = require('./adc');
for(const span of [2.56,5]){
  const lines=Array.from({length:254},(_,i)=>{
    const v=(i+1)*span/256;
    return [v,convert(v,span).code].join(',');
  });
  const a=fit(lines.join('\n'),span);
  assert.ok(a.after<1e-9 && a.before<1e-9);
  assert.equal(a.data.length,254);
  for(let i=1;i<251;i++){
    const b=fit('0.01,1\n'+((i+1)*.01)+','+(i+1)+'\n2.53,253',span);
    assert.ok(b.after<1e-9);
  }
}
const r=fit('0.5,30\n1,56\n2,108\n4.5,237',5);
assert.ok(Math.abs(r.after-Math.hypot(104/207-.5,312/207-1.5)*1000/Math.sqrt(2))<1e-9);
assert.ok(r.before>r.after);
const bad=fit('0.5，21\n1,51\n4.5,227',5);
assert.ok(bad.after>bad.before);
for(const s of ['0,0\n1,20\n2,100','1,22\n2,50\n3,255','1,22\n2,50\n3,22','1,22\n,50\n3,80','1,22\n2,3.2\n3,80','1,22\n2,99\n3,80','1,22\n1,22\n3,80','1,22\n3,80'])assert.throws(()=>fit(s,5));
console.log('PASS calibration: 508 centers, 500 fits, holdout RMS, invalid data');
