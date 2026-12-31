'use strict';
function driveBCD(k,den,round){
 if(!Number.isInteger(k)||k<0||k>255||![255,256].includes(den)||typeof round!=='boolean')throw RangeError('code or mode');
 // Integer numerator keeps the chosen rounding rule explicit.
 const tenths=Math.floor((100*k+(round?den:0))/(2*den));
 const whole=Math.floor(tenths/10),fraction=tenths%10;
 const nibble=n=>n.toString(2).padStart(4,'0');
 return {a:nibble(whole),b:nibble(fraction),display:whole+'.'+fraction};
}
if(typeof module!=='undefined')module.exports={driveBCD};
