// node build.cjs : assemble src/ en un seul fichier ../index.html
const fs=require('fs'),p=require('path'),r=f=>fs.readFileSync(p.join(__dirname,f));
const A={};for(const f of fs.readdirSync(p.join(__dirname,'assets')))A[f.replace('.webp','')]='data:image/webp;base64,'+r('assets/'+f).toString('base64');
let h=r('page.html').toString();
const put=(tag,s)=>h=h.replace(tag,()=>s);
put('/*CSS*/',r('style.css').toString());put('/*ASSETS*/','window.A='+JSON.stringify(A)+';');
put('/*UI*/',r('ui.js').toString()+'\n'+r('start.js').toString());put('/*WORLD*/',r('world.js').toString());
fs.writeFileSync(p.join(__dirname,'../index.html'),h);console.log((h.length/1024|0)+' KB');
