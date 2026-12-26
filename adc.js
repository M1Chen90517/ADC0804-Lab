function convert(v,span=5){
 if(!Number.isFinite(v)||!Number.isFinite(span)||span<=0)throw RangeError('输入或量程无效');
 const lsb=span/256;
 let code=0;
 const steps=[];
 for(let bit=7;bit>=0;bit--){
  const trial=code|(1<<bit),threshold=(trial-0.5)*lsb;
  const keep=v>=threshold;
  if(keep)code=trial;
  steps.push({bit,trial,threshold,keep,code});
 }
 const group=code>>3,base=group*8;
 return {code,lsb,group,steps,low:Math.max(0,(base-0.5)*lsb),high:Math.min(span,(base+7.5)*lsb),estimate:code*lsb};
}
function check(text,span,mode,tolerance=0){
 if(!['8','5'].includes(mode)||!Number.isInteger(tolerance)||tolerance<0)throw Error('参数无效');
 return text.trim().split(/\r?\n/).map((line,i)=>{
  const col=line.split(',').map(x=>x.trim());
  const v=Number(col[0]),actual=Number(col[1]);
  if(col.length!==2||col.includes('')||!Number.isFinite(v)||v<0||v>span||!Number.isInteger(actual)||actual<0||actual>=2**Number(mode))throw Error('第 '+(i+1)+' 行格式或范围错误');
  const x=convert(v,span),expected=mode==='8'?x.code:x.group;
  return {v,expected,actual,pass:Math.abs(actual-expected)<=tolerance};
 });
}
if(typeof module!=='undefined')module.exports={convert,check};
