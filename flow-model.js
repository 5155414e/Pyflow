'use strict';
// Each chart is a directed graph. The drawing and the worked trace share its
// edges, including junctions where two paths join before the next instruction.
const makeChart=(()=>{
 const advances=[4.1,5,8.2,10.3,10.4,16,10.5,5.1,5.9,5.9,8.5,10.7,5,7.4,5,6,10.5,6.7,9.9,10.1,10.6,9.7,10.2,9.2,10.2,10.2,5,5.2,10.7,10.7,10.7,8.6,15.9,11.5,10.5,11.8,11.6,9.7,9.4,12,11.9,4.4,9.2,11.2,9,14.7,12.1,12.3,10.3,12.3,10.4,10.4,10.5,11.8,11.5,16.2,11.4,11.3,10.4,5.9,6,5.9,7.7,7.5,5.5,9.1,10,9.3,10,9.4,6.2,10,9.7,4.1,4.1,9,4.1,14.3,9.7,9.7,10,10,6.3,8.7,5.6,9.7,9.3,13.4,9,9.3,9,7.2,5.7,7.2,10.7];
 const width=t=>[...t].reduce((a,b)=>a+(advances[b.charCodeAt(0)-32]||12),0);
 const lines=(text,limit)=>text.split('\n').flatMap(line=>{
   const out=[];let row='';
   for(const word of line.split(' ')){
    if(row&&width(row+' '+word)>limit){out.push(row);row=''}
    row+=(row?' ':'')+word;
   }
   return out.concat(row)
 });
 const gap=28;
 function symbol(data,compact){
  const {type,label}=data;
  const branch=data.picks!==undefined;
  const kind=branch?'decision':type;
  let words=lines(label,branch?121:compact?115:210);
  let span=Math.ceil(Math.max(...words.map(width)));
  let h=words.length*20+24;
  let w=Math.max(compact?112:186,span+({input:52,output:52,call:44}[kind]||30));
  if(kind==='terminal'){h=38;w=114}
  if(branch){
   h=words.length===1?76:108;
   w=Math.max(138,Math.ceil((span+12)*(words.length===1?1.42:1.62)));
  }
  w+=w%2;
  return {data,kind,words,w,h,l:w/2,r:w/2}
 }
 function measureSeq(actions,compact=false){
  const items=actions.map(d=>measure(d,compact));
  return {items,h:items.reduce((h,p)=>h+gap+p.h,-gap),l:Math.max(...items.map(p=>p.l)),r:Math.max(...items.map(p=>p.r))};
 }
 function measure(data,compact=false){
  const head=symbol(data,compact),part={head,h:head.h,l:head.l,r:head.r,type:data.type};
  const {type}=data;
  if(type==='break'){
    const exit=symbol(data.exit[0],true);
    return {...part,r:head.r+36+exit.w,exit}
  }
  if(type==='loop'||type==='decision'&&!data.no.length){
    const body=measureSeq(data.body||data.yes,compact);
    const repeat=type==='loop';
    return {...part,kind:'guard',body,repeat,
       h:head.h+body.h+(repeat?108:60),
       l:Math.max(head.l,body.l)+(repeat?28:0),
       r:Math.max(head.r+48,body.r+26)}
  }
  if(type!=='decision')return part;
  if(data.no.length===1&&data.no[0].type==='decision'){
    // A chain of tests shares one side exit for completed cases.
    const second=data.no[0],other=symbol(second,true);
    const arms=[symbol(data.yes[0],true),symbol(second.yes[0],true)];
    const fallback=symbol(second.no[0],true);
    const center=Math.max(head.r,other.r,fallback.r);
    const reach=Math.max(...arms.map(a=>a.w));
    return {...part,kind:'chain',other,arms,fallback,center,
       l:center,r:center+36+reach+24,h:head.h+other.h+fallback.h+92}
  }
  const left=measureSeq(data.yes,true),right=measureSeq(data.no,true);
  const dx=Math.max(head.l+14,left.r+10,right.l+10);
  return {...part,kind:'fork',left,right,dx,
     l:dx+left.l,r:dx+right.r,h:head.h+Math.max(left.h,right.h)+40}
 }
 function journey(nodes,edges,item){
    const frames=[],counts=[],printed=[];
    let here=nodes[0],wires=[];
    for(let safety=0;safety<1500;safety++){
      const visits=counts[here.id]||0;
      counts[here.id]=visits+1;
      const a=here.data;
      const branch=a.picks?.[visits],answer=branch==='1'?'Yes':branch==='0'?'No':'';
      if(here.kind!=='join'){
        if(here.kind==='decision'&&!answer)throw Error('Missing branch for '+item.slug+' '+a.label);
        let output=a.outputs===undefined?item.output:a.outputs;
        if(here.kind==='output'&&output!=null)printed.push(Array.isArray(output)?output[visits]:output);
        frames.push({node:here,answer,visits,wires,value:a.values?.[visits],printed:printed.join('\n')});
        wires=[];
      }
      if(a.label==='End')return frames;
      const next=edges.find(e=>e.from===here&&e.answer===answer);
      if(!next)throw Error('Broken route in '+item.slug+' at '+a.label);
      wires.push(next.id);here=next.to;
    }
    throw Error('Unbounded example in '+item.slug)
 }
 return item=>{
   const nodes=[],edges=[];
   const place=(head,x,top)=>{
      const n={...head,x,y:top+head.h/2,top,bottom:top+head.h,id:nodes.length};
      nodes.push(n);return n;
   };
   const point=(x,y)=>place({h:0,w:0,kind:'join',data:{}},x,y);
   const up=n=>[n.x,n.top],down=n=>[n.x,n.bottom];
   const side=(n,sign=1)=>[n.x+sign*(n.w/2-(['input','output'].includes(n.kind)?9:0)),n.y];
   const link=(from,to,pts=[down(from),up(to)],answer='',at=null)=>{
      if(from.data.type==='break'&&!answer){answer='No';at=[from.x+20,from.bottom+15]}
      edges.push({id:edges.length,from,to,pts,answer,at})
   };
   function sequence(plan,x,y,outer){
     let begin,last;
     for(const p of plan.items){
       const {entry,exit}=part(p,x,y,outer);
       if(last)link(last,entry);
       begin??=entry;last=exit;y+=p.h+gap;
     }
     return {entry:begin,exit:last}
   }
   function part(p,x,y,outer){
     const end=y+p.h,head=place(p.head,x,y+(p.repeat?26:0));
     const {bottom,top}=head;
     if(p.kind==='fork'){
        const mid=point(x,end);
        for(const sign of [-1,1]){
          const xx=x+sign*p.dx,b=sequence(sign<0?p.left:p.right,xx,bottom+14,outer);
          link(head,b.entry,[side(head,sign),[xx,head.y],up(b.entry)],sign<0?'Yes':'No',[xx-sign*24,bottom-3]);
          link(b.exit,mid,[down(b.exit),[xx,end],up(mid)]);
        }
        return {entry:head,exit:mid};
     }
     if(p.kind==='chain'){
        const q2=place(p.other,x,bottom+32),fallback=place(p.fallback,x,q2.bottom+32);
        const mid=point(x,end),rx=x+p.r;
        let branchEnd=null;
        for(const [i,q] of [head,q2].entries()){
          const dest=i?fallback:q2;
          const a=p.arms[i],result=place(a,x+p.center+36+a.l,q.y-a.h/2);
          link(q,dest,undefined,'No',[x+20,q.bottom+18]);
          link(q,result,[side(q),side(result,-1)],'Yes',[x+p.center+18,q.y-11]);
          if(!i){branchEnd=result;continue}
          const join=point(rx,result.y);
          link(branchEnd,join,[side(branchEnd),[rx,branchEnd.y],up(join)]);
          link(result,join,[side(result),up(join)]);
          link(join,mid,[down(join),[rx,end],up(mid)]);
        }
        link(fallback,mid);
        return {entry:head,exit:mid}
     }
     if(p.kind==='guard'){
        const bottomJoin=point(x,end),rx=x+p.r;
        const entry=p.repeat?point(x,y):head;
        const loop={rx};
        if(p.repeat)link(entry,head);
        const b=sequence(p.body,x,bottom+32,loop);
        link(head,b.entry,undefined,'Yes',[x+23,bottom+18]);
        const through=loop.join||bottomJoin;
        link(head,through,loop.join?[side(head),[rx,head.y],up(through)]:[side(head),[rx,head.y],[rx,end],up(through)],'No',[x+head.r+22,head.y-11]);
        if(loop.join)link(loop.join,bottomJoin,[down(loop.join),[rx,end],up(bottomJoin)]);
        if(p.repeat){
          const turn=end-24,back=x-p.l;
          link(b.exit,entry,[down(b.exit),[x,turn],[back,turn],[back,y],up(entry)]);
        }else link(b.exit,bottomJoin);
        return {entry,exit:bottomJoin}
     }
     if(p.type==='break'){
       const result=place(p.exit,x+head.r+36+p.exit.l,head.y-p.exit.h/2);
       const split=point(outer.rx,head.y);outer.join=split;
       link(head,result,[side(head),side(result,-1)],'Yes',[x+head.r+18,head.y-11]);
       link(result,split,[side(result),up(split)]);
       return {entry:head,exit:head}
     }
     return {entry:head,exit:head}
   }
   const plan=measureSeq([{type:'terminal',label:'Start',hint:'Begin the worked example. Follow the arrows to find the next instruction.'},...chartLibrary[item.slug],{type:'terminal',label:'End',hint:'The example has finished. There are no further instructions.'}]);
   const width=plan.l+plan.r+32;sequence(plan,plan.l+16,14);
   const frames=journey(nodes,edges,item);
   return {nodes,edges,frames,width,height:plan.h+28}
 }
})();

