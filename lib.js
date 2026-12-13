(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.EqLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function equivalentMass(molar,n){
  const M=num(molar,'الكتلة المولية'),N=num(n,'عدد المكافئات في المول');
  if(M<=0)throw Error('الكتلة المولية يجب أن تكون أكبر من صفر.');
  if(N<1||N!==Math.floor(N))throw Error('عدد المكافئات في المول يجب أن يكون عددًا صحيحًا أكبر من صفر.');
  return {equivalent:M/N,molar:M,n:N};
}
function normality(mass,eqMass,volume){
  const G=num(mass,'كتلة المذاب'),E=num(eqMass,'الكتلة المكافئة'),V=num(volume,'حجم المحلول');
  if(G<=0)throw Error('كتلة المذاب يجب أن تكون أكبر من صفر.');
  if(E<=0)throw Error('الكتلة المكافئة يجب أن تكون أكبر من صفر.');
  if(V<=0)throw Error('حجم المحلول يجب أن يكون أكبر من صفر.');
  const equivalents=G/E;
  return {equivalents,normal:equivalents/V,gramsPerLitre:G/V};
}
function titration(n1,v1,v2,nFactor){
  const A=num(n1,'تركيز المحلول المعلوم'),V1=num(v1,'حجم المحلول المعلوم'),V2=num(v2,'حجم المحلول المجهول'),K=num(nFactor,'عدد المكافئات في المول');
  if(A<=0)throw Error('تركيز المحلول المعلوم يجب أن يكون أكبر من صفر.');
  if(V1<=0||V2<=0)throw Error('الحجمان يجب أن يكونا أكبر من صفر.');
  if(K<1||K!==Math.floor(K))throw Error('عدد المكافئات في المول يجب أن يكون عددًا صحيحًا أكبر من صفر.');
  const n2=A*V1/V2;
  return {normal:n2,molar:n2/K,nFactor:K,product:A*V1};
}
return {equivalentMass,normality,titration,fmt};
}));
