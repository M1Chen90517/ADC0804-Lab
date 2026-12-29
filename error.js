'use strict';
const Quant = (()=>{
  const adc = typeof module==='undefined' ? convert : require('./adc.js').convert;
  function measure(input,span){
    if(!Number.isFinite(input)||input<0||input>span)throw RangeError('输入超出范围');
    const {code,group,lsb,estimate,low,high}=adc(input,span);
    const midpoint=(low+high)/2;
    return {input,code,group,lsb,low,high,estimate,midpoint,
      error8:estimate-input,error5:midpoint-input};
  }
  function sweep(span){
    const rows=Array.from({length:4097},(_,i)=>measure(i/4096*span,span));
    const rms=key=>Math.sqrt(rows.reduce((s,x)=>s+x[key]**2,0)/rows.length);
    return {rows,rms8:rms('error8'),rms5:rms('error5')};
  }
  return {measure,sweep};
})();
if(typeof module!=='undefined')module.exports=Quant;
