// Runs every jdemo/<key>/Demo.java and stores {code, out} in jdemos_built.js
const fs=require('fs'),cp=require('child_process'),path=require('path');
const dir=path.join(__dirname,'jdemo');const R={};
for(const k of fs.readdirSync(dir).filter(x=>/^f\d\d$/.test(x)).sort()){
  const code=fs.readFileSync(path.join(dir,k,'Demo.java'),'utf8');
  const r=cp.spawnSync('java',['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','Demo.java'],{cwd:path.join(dir,k),encoding:'utf8'});
  if(r.status!==0)throw new Error(k+' failed: '+r.stderr);
  R[k]={code:code.replace(/\s+$/,'')+'\n',out:r.stdout.split('\n').filter(l=>!/Picked up/.test(l)).join('\n').replace(/\s+$/,'')};
}
fs.writeFileSync(path.join(__dirname,'jdemos_built.js'),'var JDEMO='+JSON.stringify(R)+';\n');
console.log('demos',Object.keys(R).length);
