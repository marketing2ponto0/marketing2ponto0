
import fs from 'node:fs'; import path from 'node:path';
fs.rmSync('dist',{recursive:true,force:true}); fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('site-src/index.html','dist/index.html');
fs.copyFileSync('site-src/sw.js','dist/sw.js');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of walk('site-src/assets')){
  const rel=path.relative('site-src/assets',f).replace(/\.b64$/,'');
  const out=path.join('dist/assets',rel);
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out, Buffer.from(fs.readFileSync(f,'utf8'),'base64'));
}
console.log('build ok');
