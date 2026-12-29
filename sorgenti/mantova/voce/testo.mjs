import fs from 'fs';const R=new URL('../../../mantova/',import.meta.url).pathname;
const src=fs.readFileSync(R+'mappa.js','utf8').split('\n');
const L=new Function(fs.readFileSync(R+'dati.js','utf8')+';return LUOGHI')();
const ord=src.find(l=>l.startsWith('const SY=window')).replace('window.speechSynthesis','null'),inp=src.find(l=>l.startsWith('const inParole='));
const f=new Function(ord+inp+';return inParole')();
const P=JSON.parse(fs.readFileSync(R+'passeggiate.json'));const o={};
for(const l of L)o[l[0]]=f(l[1]+'. '+l[6].replace(/[:;,]? ?nella foto,? [^.]*/i,''));
P.forEach((p,i)=>o['p'+i]=f(p.n+'. '+p.t));
fs.writeFileSync('testi.json',JSON.stringify(o,null,1));console.log(Object.keys(o).length)
