// Letölti az Országos Vízjelző Szolgálat gönyűi és bajai előrejelzését, és data/viz.json-ba menti.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
export function parse(html,nev='G\\S{1,8}ny\\S{1,8}'){
  const t=html.replace(/<[^>]*>/g,' ').replace(/&#177;|&plusmn;/g,'±').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
  const m=t.match(new RegExp(nev+' ?\\( ?(\\d{4})\\. ?(\\d\\d)\\. ?(\\d\\d)\\. ?(\\d\\d:\\d\\d) ?\\)([^()]*)'));
  if(!m)throw Error('Nem találom a sort: '+nev);
  const n=(m[5].match(/-?\d+/g)||[]).map(Number);
  if(n.length<13||n.slice(0,13).some(v=>v<-150||v>1100))throw Error('Hibás sor: '+m[5].slice(0,120));
  const d0=Date.UTC(+m[1],m[2]-1,+m[3]),iso=k=>new Date(d0+k*864e5).toISOString().slice(0,10),days=[];
  for(let i=1;i<=6;i++)days.push([iso(i),n[2*i-1],n[2*i]]);
  return{issued:`${iso(0)}T${m[4]}`,now:{t:`${iso(0)}T07:00`,v:n[0]},days};
}
if(process.argv[1]?.endsWith('viz.mjs')){
  const f=process.argv[2]||'data/viz.json',r=await fetch('https://www.hydroinfo.hu/tables/dunelotH.html',{signal:AbortSignal.timeout(30000)});
  if(!r.ok)throw Error('HTTP '+r.status);
  const h=new TextDecoder('iso-8859-2').decode(await r.arrayBuffer());
  let old='';try{old=readFileSync(f,'utf8')}catch{}
  // a bajai sor hibája ne vigye magával a győrit
  const o=parse(h);try{o.baja=parse(h,'\\bBaja')}catch(e){console.warn(e.message);try{o.baja=JSON.parse(old).baja}catch{}}
  const s=JSON.stringify(o);
  if(old!==s){mkdirSync(f.replace(/\/[^/]*$/,''),{recursive:true});writeFileSync(f,s);console.log('Frissítve',s)}else console.log('Nincs változás');
}
