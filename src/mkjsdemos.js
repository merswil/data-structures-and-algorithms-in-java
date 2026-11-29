// runs every JS twin once (node) and writes jsdemos_built.js = {key:{code,out}}
const D=require('./jsdemos.js'),fs=require('fs');const R={};
for(const k of Object.keys(D).sort()){
  const lines=[];const print=(...a)=>lines.push(a.map(x=>typeof x==='string'?x:(typeof x==='object'?JSON.stringify(x):String(x))).join(' '));
  try{ new Function('print',D[k])(print); }catch(e){ throw new Error(k+': '+e.message); }
  R[k]={code:D[k],out:lines.join('\n')};
}
fs.writeFileSync(__dirname+'/jsdemos_built.js','var JSDEMO='+JSON.stringify(R)+';\n');
console.log('js demos',Object.keys(R).length);
if(process.argv[2]) console.log(R[process.argv[2]].out);
