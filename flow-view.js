'use strict';
let chart=null;
const flowKinds={
 terminal:['Start / End','Begin or finish.'],process:['Process','Calculate or change a value.'],
 input:['Input','Read data.'],output:['Output','Show or write a result.'],
 io:['Input / Output','Read or display data.'],decision:['Decision','Follow Yes or No.'],
 call:['Subroutine','Call a defined operation.'],arrow:['Flow line','Follow the arrow.']
};
function flowShape(kind,w,h,mini=false){
 const x=w/2,y=h/2,a=mini?4:9;
 if(kind==='terminal')return '<ellipse rx="'+x+'" ry="'+y+'"/>';
 if(kind==='decision')return '<path d="M0 '+(-y)+'L'+x+' 0L0 '+y+'L'+(-x)+' 0Z"/>';
 if(['io','input','output'].includes(kind))return '<path d="M'+(-x+a*2)+' '+(-y)+'H'+x+'L'+(x-a*2)+' '+y+'H'+(-x)+'Z"/>';
 if(kind==='arrow')return '<path d="M-16 0H15M9 -5L15 0 9 5" fill="none"/>';
 let shape='<rect x="'+(-x)+'" y="'+(-y)+'" width="'+w+'" height="'+h+'"/>';
 if(kind==='call')shape+='<path d="M'+(a-x)+' '+(-y)+'V'+y+'M'+(x-a)+' '+(-y)+'V'+y+'" fill="none"/>';
 return shape
}
function flowKeyIcon(kind){
 return '<svg aria-hidden="true" class="fc-shape fc-'+kind+'" viewBox="-21 -14 42 28" width="42" height="28">'+flowShape(kind,34,kind==='decision'?24:18,true)+'</svg>'
}
function flowGuide(){
 const names=['terminal','process','io','decision'];
 if(chart.nodes.some(n=>n.kind==='call'))names.push('call');
 names.push('arrow');
 return '<div class="fc-guide"><h3>Symbol key</h3>'+names.map(k=>'<div class="fc-keyline">'+flowKeyIcon(k)+'<div><strong>'+flowKinds[k][0]+'</strong><span>'+flowKinds[k][1]+'</span></div></div>').join('')+
 '<p>Follow the original example or select any symbol to see what it does.</p></div>'
}
function makeSvg(){
 const {width,height,nodes,edges}=chart;
 const marker=(tone,offset)=>'<marker id="fc-tip-'+tone+offset+'" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="'+(offset?13:10)+'" refY="7" orient="auto"><path fill="'+(tone?'#6945dc':'#646b8d')+'" d="M0 2L9 7 0 12Z"/></marker>';
 const traceLine=e=>{
   const offset=e.to.kind==='join'&&edges.filter(v=>v.to===e.to).length>1?1:0;
   const path=e.pts.map(([a,b],i)=>(i?'L':'M')+a+' '+b).join('');
   const label=e.answer?'<text class="fc-answer" x="'+e.at[0]+'" y="'+e.at[1]+'" dy=".34em">'+e.answer+'</text>':'';
   const points=e.pts;
   let guide='';
   // A second arrow on a long return fixes the reading direction on a tall loop.
   for(let i=1;i<points.length;i++){
     const [x,y]=points[i],prior=points[i-1][1];
     if(x===points[i-1][0]&&Math.abs(y-prior)>140){
       const mid=(prior+y)/2,dy=6*Math.sign(y-prior);
       guide+='<path class="fc-direction" d="M'+(x-4)+' '+(mid-dy)+'L'+x+' '+mid+'L'+(x+4)+' '+(mid-dy)+'"/>';
     }
   }
   return '<g data-wire="'+e.id+'" class="fc-wire" style="--tip:url(#fc-tip-0'+offset+');--bright:url(#fc-tip-1'+offset+')"><path class="fc-link" d="'+path+'"/>'+guide+label+'</g>'
 };
 const node=n=>{
   if(n.kind==='join')return edges.filter(e=>e.to===n).length>1?'<circle cx="'+n.x+'" cy="'+n.y+'" r="3.5" fill="#646b8d"/>':'';
   const name=flowKinds[n.kind][0]+', '+n.data.label.replaceAll('\n',' ');
   return '<g class="fc-symbol fc-'+n.kind+'" transform="translate('+n.x+' '+n.y+')" data-act="step:'+n.id+'" role="button" aria-label="'+esc(name)+'" aria-pressed="false" tabindex="0"><g class="fc-shape">'+
     flowShape(n.kind,n.w,n.h)+'</g><text>'+n.words.map((t,i)=>'<tspan x="0" y="'+((i-(n.words.length-1)/2)*20+5.6)+'">'+esc(t)+'</tspan>').join('')+'</text></g>'
 };
 return '<svg role="group" aria-label="Flowchart of '+esc(current.title||current.name)+'" class="fc-drawing" style="--natural:'+width+'px;--ratio:'+(width/height)+'" viewBox="0 0 '+width+' '+height+'"><defs>'+marker(0,0)+marker(0,1)+marker(1,0)+marker(1,1)+'</defs>'+edges.map(traceLine).join('')+nodes.map(node).join('')+'</svg>'
}
function flowchart(){
 chart=makeChart(current);
 return '<section class="flow" aria-label="Interactive flowchart"><div class="flowtop"><h2>'+icon('workflow',21)+'How it works</h2><div>'+btn('fit','','Zoom in','border fc-fit')+btn('play','play','Play flow','flowplay')+ib('expand','maximize-2','Expand flowchart','exp',17)+'</div></div>'+
 '<div class="fc-shell"><div class="fc-window" tabindex="0" aria-label="Program flowchart">'+makeSvg()+'</div>'+
 '<div class="fc-aside">'+flowGuide()+'<div class="fc-info" aria-live="polite" aria-atomic="true" hidden></div>'+
 '<div class="fc-controls" hidden>'+ib('backstep','chevron-left','Previous step')+'<span class="fc-position"></span>'+ib('forwardstep','chevron-right','Next step')+ib('endflow','x','Close steps')+'</div></div></div><div class="build-link">'+btn('openbuilder','workflow',project?'Open starter in builder':'Open in builder','quiet')+'</div></section>';
}
function stopFlow(){
 clearTimeout(flowTimer);flowTimer=null;
 const b=$('.flowplay');
 if(b&&chart){
  const last=flowIndex===chart.frames.length-1;
  b.innerHTML=icon(last?'rotate-ccw':'play',16)+(last?'Replay':flowIndex<0?'Play flow':'Resume')
 }
}
function showStep(i,manual=true,inspect=null){
 const f=$('.flow');if(!f||!chart)return;
 const frame=chart.frames[i],node=inspect||frame?.node;
 const info=$('.fc-info',f),controls=$('.fc-controls',f);
 flowIndex=i;
 if(manual)stopFlow();
 f.classList.toggle('stepping',!!node);
 $('.fc-guide',f).hidden=!!node;info.hidden=controls.hidden=!node;
 const active=frame?.answer?chart.frames[i+1].wires:frame?.wires||[];
 $$('[data-wire]',f).forEach(w=>w.classList.toggle('chosen',active.includes(+w.dataset.wire)));
 const symbols=$$('.fc-symbol',f);
 symbols.forEach(g=>{
  const on=g.dataset.act==='step:'+node?.id;
  g.classList.toggle('lit',on);
  g.setAttribute('aria-pressed',on?'true':'false')
 });
 if(!node){info.innerHTML='';$('.fc-window',f).scrollTop=0;return}
 const data=node.data,detail=typeof data.hint==='number'?current.steps[data.hint-1][2]:data.hint;
 const answer=frame?.answer?'<span class="fc-choice">'+frame.answer+'</span>':'';
 const value=frame?.value!==undefined?'<pre class="fc-value">'+esc(frame.value)+'</pre>':'';
 const printed=frame?.printed?'<div class="fc-print">Example output<pre>'+esc(frame.printed)+'</pre></div>':'';
 const reason=inspect?'<div class="fc-other">The original example skips this step.</div>':'';
 const repeat=frame?.visits>0?' · Visit '+(frame.visits+1):'';
 info.innerHTML='<div class="fc-tag">'+flowKeyIcon(node.kind)+'<strong>'+flowKinds[node.kind][0]+repeat+'</strong>'+answer+'</div><h3>'+esc(data.label.replaceAll('\n',' '))+'</h3><p>'+prose(detail)+'</p>'+reason+value+printed;
 $('.fc-position',f).textContent=inspect?'Other path':(i+1)+' / '+chart.frames.length;
 $('[data-act=backstep]',f).disabled=i<=0;
 $('[data-act=forwardstep]',f).disabled=i>=chart.frames.length-1;
 const windowEl=$('.fc-window',f),g=$('.fc-symbol.lit',f);
 if(g){
   const box=windowEl.getBoundingClientRect(),r=g.getBoundingClientRect();
   if(r.top<box.top+12||r.bottom>box.bottom-12)windowEl.scrollTop+=(r.top+r.bottom-box.top-box.bottom)/2;
   if(r.left<box.left||r.right>box.right)windowEl.scrollLeft+=(r.left+r.right-box.left-box.right)/2;
 }
}
function toggleFlowFit(b){
 const area=$('.flow');
 const large=area.classList.toggle('magnified');
 b.textContent=large?'Fit chart':'Zoom in';
 const pane=$('.fc-window',area);
 const focus=$('.fc-symbol.lit',area);
 const anchor=focus?.getBoundingClientRect(),bounds=pane.getBoundingClientRect();
 if(anchor){
   pane.scrollTop+=(anchor.top+anchor.bottom-bounds.top-bounds.bottom)/2;
   pane.scrollLeft+=(anchor.left+anchor.right-bounds.left-bounds.right)/2;
 }else{pane.scrollTop=0;pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)/2}
}
function inspectStep(id){
 const path=chart.frames;
 let ix=path.findIndex((frame,k)=>frame.node.id===id&&k>=flowIndex);
 if(ix<0)ix=path.findIndex(frame=>frame.node.id===id);
 showStep(ix,true,ix<0?chart.nodes[id]:null)
}
function playFlow(){
 if(flowTimer){stopFlow();return}
 let pos=(flowIndex+1)%chart.frames.length;
 $('.flowplay').innerHTML=icon('pause',16)+'Pause';
 function tick(){
  showStep(pos++,false);
  if(pos===chart.frames.length){stopFlow();return}
  flowTimer=setTimeout(tick,chart.frames.length>30?1650:2600);
 }
 tick()
}
