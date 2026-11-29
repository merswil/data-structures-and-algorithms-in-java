var fs=require('fs'),path=require('path'),cp=require('child_process');
var out=path.resolve(process.argv[2]||'java-out');process.chdir(__dirname);
eval(fs.readFileSync('ex_built.js','utf8')+';global.EX=EX;');
var J=require('./javatask.js');
var ok=0,bad=[];
EX.filter(function(e){return !e.jsOnly;}).forEach(function(ex){
  ['starter','solution'].forEach(function(kind){
    var d=path.join(out,kind,ex.id);fs.mkdirSync(d,{recursive:true});
    fs.writeFileSync(path.join(d,'Task.java'),J.javaTask(ex,kind==='starter'?J.javaStarter(ex):ex.solJava));
  });
  var res=cp.spawnSync('java',['Task.java'],{cwd:path.join(out,'solution',ex.id),encoding:'utf8',timeout:60000});
  var txt=(res.stdout||'')+(res.stderr||'');
  var line=txt.split('\n').filter(function(l){return /tests passed|error|FAIL/.test(l)}).slice(0,3).join(' | ');
  var good=new RegExp('^'+ex.tests.length+' / '+ex.tests.length+' tests passed','m').test(res.stdout||'');
  var st=cp.spawnSync('java',['Task.java'],{cwd:path.join(out,'starter',ex.id),encoding:'utf8',timeout:60000});
  var stOk=/Not implemented yet/.test(st.stdout||'');
  console.log((good&&stOk?'OK  ':'BAD ')+ex.id.padEnd(6)+line.slice(0,110)+(stOk?'':' [starter did not report TODO: '+(st.stderr||st.stdout).slice(0,200)+']'));
  if(good&&stOk)ok++;else bad.push(ex.id);
});
console.log(ok+'/'+EX.filter(function(e){return !e.jsOnly;}).length+' verified; bad:',bad.join(','));
