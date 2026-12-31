'use strict';

// 每行给出参考电压、实际读数。首尾用作锚点，中间点单独评估。
function calibrate(text, span) {
  if (![5, 2.56].includes(span)) throw Error('请选择量程');
  const rows = text.trim().split(/\r?\n/);
  if (rows.length < 3 || rows.length > 256) throw Error('需要 3 至 256 行，至少留一个独立验证点');
  const data = rows.map((line, i) => {
    const a = line.split(/[,，]/).map(s => s.trim());
    if (a.length !== 2 || !/^(?:\d+\.?\d*|\.\d+)$/.test(a[0]) || !/^\d+$/.test(a[1])
        || +a[0] > span || +a[1] > 255)
      throw Error('第 ' + (i+1) + ' 行需要量程内的十进制电压和 0–255 的整数码');
    return {v: +a[0], code: +a[1]};
  });
  const lo = data[0], hi = data[data.length-1];
  if (lo.code === 0 || hi.code === 255 || hi.code <= lo.code || hi.v <= lo.v)
    throw Error('锚点的电压和码值都要递增，避开可能饱和的 0 和 255');
  const gain = (hi.v - lo.v) / (hi.code - lo.code);
  const offset = lo.v - gain * lo.code;
  for (const r of data) {
    if (r.v < lo.v || r.v > hi.v || r.code < lo.code || r.code > hi.code)
      throw Error('验证电压和码值须在两锚点之间，避免外推');
    r.before = 1000 * (r.code * span / 256 - r.v);
    r.after = 1000 * (r.code * gain + offset - r.v);
  }
  if (data.slice(1,-1).some(r=>r.v===lo.v || r.v===hi.v))
    throw Error('验证电压不能重复使用锚点');
  const rms = key => Math.sqrt(data.slice(1,-1).reduce((s,r)=>s+r[key]**2,0)/(data.length-2));
  return {gain, offset, data, before:rms('before'), after:rms('after')};
}
if (typeof module !== 'undefined') module.exports = calibrate;
