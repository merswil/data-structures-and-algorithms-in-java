// Runs every jdemo/<key>/Demo.java and stores {code, out} in jdemos_built.js
const fs=require('fs'),cp=require('child_process'),path=require('path');
const TRAJAR=[path.join(__dirname,'jrun','tra2017.jar'),path.join(__dirname,'..','java-runtime','tra2017.jar')].find(p=>fs.existsSync(p));
const dir=path.join(__dirname,'jdemo');const R={};
for(const k of fs.readdirSync(dir).filter(x=>/^f\d\d$/.test(x)).sort()){
  const code=fs.readFileSync(path.join(dir,k,'Demo.java'),'utf8');
  const r=cp.spawnSync('java',['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','Demo.java'],{cwd:path.join(dir,k),encoding:'utf8'});
  if(r.status!==0)throw new Error(k+' failed: '+r.stderr);
  R[k]={code:code.replace(/\s+$/,'')+'\n',out:r.stdout.split('\n').filter(l=>!/Picked up/.test(l)).join('\n').replace(/\s+$/,'')};
  const tf=path.join(dir,k,'Tra.java');
  if(fs.existsSync(tf)){
    const tc=fs.readFileSync(tf,'utf8');
    const rt=cp.spawnSync('java',['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-cp',TRAJAR,'Tra.java'],{cwd:path.join(dir,k),encoding:'utf8'});
    if(rt.status!==0)throw new Error(k+' Tra failed: '+rt.stderr);
    R[k].tra={code:tc.replace(/\s+$/,'')+'\n',out:rt.stdout.split('\n').filter(l=>!/Picked up/.test(l)).join('\n').replace(/\s+$/,'')};
  }
}
fs.writeFileSync(path.join(__dirname,'jdemos_built.js'),'var JDEMO='+JSON.stringify(R)+';\n');
console.log('demos',Object.keys(R).length);
