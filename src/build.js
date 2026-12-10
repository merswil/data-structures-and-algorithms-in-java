process.chdir(__dirname);
const fs=require('fs');
function regions(file){const t=fs.readFileSync(file,'utf8').split('\n');const out={};let name=null,buf=[];
 for(const l of t){const m=l.match(/\/\/ <<(\w+)/);if(m){name=m[1];buf=[];continue;}
  if(l.match(/\/\/ >>/)&&name){out[name]=buf.map(x=>x.startsWith('    ')?x.slice(4):x).join('\n').replace(/\s+$/,'');name=null;continue;}
  if(name)buf.push(l);} return out;}
const J=Object.assign({},regions('java-src/SampleExam.java'),regions('java-src/RR.java'),regions('java-src/CC.java'));
const g=regions('java-src/Graphs.java'); J.cycle=g.cycle;
J.reach=J.reach; J.components=J.components;
const need=['countWithin','reach','components','cycle'];need.forEach(k=>{if(!J[k])throw new Error('missing '+k)});
require('child_process').execSync('node exdata.js',{stdio:'inherit'});require('child_process').execSync('node mkdemos.js',{stdio:'inherit'});require('child_process').execSync('node mkjsdemos.js',{stdio:'inherit'});
const js=['var JAVA='+JSON.stringify(J)+';',fs.readFileSync('algos.js','utf8').replace(/if \(typeof module[\s\S]*$/,''),fs.readFileSync('ui.js','utf8'),fs.readFileSync('labs2.js','utf8'),fs.readFileSync('content.js','utf8'),fs.readFileSync('content2.js','utf8'),fs.readFileSync('figs1.js','utf8'),fs.readFileSync('figs2.js','utf8'),fs.readFileSync('figs3.js','utf8'),fs.readFileSync('ex_built.js','utf8'),fs.readFileSync('jdemos_built.js','utf8'),fs.readFileSync('jsdemos_built.js','utf8'),fs.readFileSync('javatask.js','utf8').replace(/if \(typeof module[\s\S]*$/,''),fs.readFileSync('quiz.js','utf8'),fs.readFileSync('editor.js','utf8'),fs.readFileSync('exui.js','utf8'),fs.readFileSync('jrunner.js','utf8'),fs.readFileSync('tra_built.js','utf8'),fs.readFileSync('tra.js','utf8'),fs.readFileSync('defs.js','utf8'),fs.readFileSync('defill.js','utf8'),fs.readFileSync('topics.js','utf8'),'start();'].join('\n');
let html=fs.readFileSync('shell.html','utf8').replace('%%CSS%%',()=>fs.readFileSync('style.css','utf8')+fs.readFileSync('design.css','utf8')).replace('%%JS%%',()=>js.replace(/<\/script/g,'<\\/script'));
fs.writeFileSync('index.html',html);console.log('ok',html.length);
fs.writeFileSync('bundle.js',js);
