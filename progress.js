'use strict';
// Keep an independent record for each program. Delayed writes from a second
// tab can never clear a pass or replace a different program's code.
const tracking=(()=>{
 const rows=new Map(),pending=new Set();
 let busy=false,active=false,delay,ready=false,storage=true,offset=0,localOnly=true;
 let status='Saved on this device',initialHash=null;
 const read=k=>{try{return JSON.parse(localStorage.getItem('pyflow2.'+k))}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem('pyflow2.'+k,JSON.stringify(v))}catch{storage=false}};
 function show(s){
  status=s;
  document.querySelectorAll('[data-synced]').forEach(t=>{t.textContent=s});
 }
 function localText(){return storage?'Saved on this device':'Sync unavailable · keep this page open'}
 function cache(r,unsent){
    rows.set(r.item,r);
    write('row.'+r.item,{...r,unsent});
    if(unsent)pending.add(r.item);else pending.delete(r.item)
 }
 function apply(r){
    const [group,name,n]=r.item.split(':');
    if(group==='draft'){if(/^(?:level-[012]-|project-)[a-z0-9-]+$/.test(name))draft[name]=r.data;return}
    if(group==='resume'){if(/^(lesson|projects)\/[a-z0-9/-]+$/.test(r.data)) progress.resume=r.data;return}
    if(group==='program'){
      if(r.data==='1'&&programs[name]&&['0','1','2'].includes(n)&&!progress.passed.includes(name+':'+n))progress.passed.push(name+':'+n);
      return
    }
    if(!['saved','quiz','projects','legacy'].includes(group))return;
    progress[group]=progress[group].filter(x=>x!==name);
    if(r.data==='1')progress[group].push(name);
 }
 function merge(r){
   const own=rows.get(r.item);
   if(own&&own.updated>=r.updated)return false;
   cache(r,false);apply(r);return true;
 }
 function record(item,data,fast=false){
    if(item==='resume') initialHash=null;
    const old=rows.get(item);
    if(old?.data===data)return;
    if(data.length>32000){show('Long draft saved on this device only');return}
    const r={item,data,updated:Math.max(Date.now()+offset,(old?.updated||0)+1)};
    cache(r,true);apply(r);
    if(ready)show(localOnly?localText():'Saving…');
    clearTimeout(delay);delay=setTimeout(()=>flush(),fast?20:750);
 }
 function remember(){save('progress',progress);save('draft',draft)}
 function restore(){
    if(!progress.legacy)progress.legacy=[...new Set([...progress.done,...progress.exercise])];
    progress.passed??=[];
    try{
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);if(!key?.startsWith('pyflow2.row.'))continue;
        const r=read(key.slice(8));if(!r?.item)continue;
        if(r.unsent)pending.add(r.item);
        rows.set(r.item,{item:r.item,data:r.data,updated:r.updated});apply(r);
      }
    }catch{storage=false}
    for(const k of ['saved','quiz','projects','legacy'])for(const s of [...progress[k]]){
      if(!rows.has(k+':'+s))cache({item:k+':'+s,data:'1',updated:1},true)
    }
    for(const key of progress.passed)if(!rows.has('program:'+key))cache({item:'program:'+key,data:'1',updated:1},true);
    recalculate();remember()
 }
 async function pull(first=false){
    restore(); ready=true; localOnly=true; show(localText());
    if(first && initialHash===null && !rows.has('resume')) rememberRoute();
 }
 async function flush(){ /* GitHub Pages: progress stored locally in this browser. */ }
 function start(){
    restore();
    if(!location.hash){
      if(progress.resume)history.replaceState(null,'','#'+progress.resume);
      initialHash=location.hash;
    }
    render(true);pull(true);
    window.addEventListener('online',()=>pull());
    window.addEventListener('pagehide',()=>flush(true));
    document.addEventListener('visibilitychange',()=>document.hidden?flush(true):pull());
    setInterval(()=>{if(!document.hidden&&localOnly)pull()},45000);
 }
 return{start,record,status:()=>status,pull};
})();
