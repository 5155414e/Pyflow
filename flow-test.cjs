const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const files=['course','projects','flow-data','flow-model'];
const {course,projects,makeChart,chartLibrary}=vm.runInNewContext(files.map(f=>fs.readFileSync(''+f+'.js','utf8')).join('\n')+';({course,projects,makeChart,chartLibrary})');
const lessons=course.flatMap(m=>m.items),all=lessons.concat(projects),counters={charts:0,decisions:0,loops:0,joins:0,edges:0,shapes:0,frames:0};
assert.equal(all.length,96);
assert.equal(Object.keys(chartLibrary).length,all.length);
const projectResults=['[2.0, 3.0]','C3H8','0.34375','4.0','2.25','2'];
const inRange=(v,a,b)=>v>Math.min(a,b)&&v<Math.max(a,b);
for(const item of all){
 const {nodes,edges,width,height,frames}=makeChart(item);
 const check=(cond,s)=>assert.ok(cond,item.slug+' '+s);
 counters.charts++;counters.edges+=edges.length;counters.frames+=frames.length;
 const terminals=nodes.filter(n=>n.kind==='terminal');
 assert.equal(terminals.length,2);
 const [start,end]=terminals;
 check(start.data.label==='Start'&&end.data.label==='End','terminals');
 const reachable=(origin,from,to)=>{
  const set=new Set([origin]);
  for(const n of set)for(const e of edges)if(e[from]===n)set.add(e[to]);
  return set.size
 };
 check(reachable(start,'from','to')===nodes.length,'unreachable symbol');
 check(reachable(end,'to','from')===nodes.length,'path without an exit');
 for(const n of nodes){
  const input=edges.filter(e=>e.to===n),output=edges.filter(e=>e.from===n);
  check(n.kind==='join'?input.length>0:input.length===(n===start?0:1),'incorrect input count '+n.data.label);
  check(output.length===(n===end?0:n.kind==='decision'?2:1),'incorrect output count '+n.data.label);
  if(n.kind==='join'){counters.joins++;continue}
  counters.shapes++;
  if(n.kind==='decision'){
   counters.decisions++;
   check(n.data.label.endsWith('?'),'decision without a question');
   check(output.map(e=>e.answer).sort().join('/')==='No/Yes','missing choice');
   if(n.data.type==='loop'){
    counters.loops++;
    check(input[0].from.kind==='join'&&edges.filter(e=>e.to===input[0].from).length===2,'missing loop return');
   }
  }
  check(n.data.hint&&n.top>=0&&n.bottom<=height&&n.x-n.w/2>=0&&n.x+n.w/2<=width,'bad symbol '+n.data.label);
  for(const other of nodes.filter(o=>o!==n&&o.kind!=='join')){
   check(Math.abs(other.x-n.x)>=(n.w+other.w)/2 || Math.abs(other.y-n.y)>=(n.h+other.h)/2,'overlap '+n.data.label+' and '+other.data.label);
  }
 }
 const segments=[];
 for(const e of edges){
  const border=(n,[x,y])=>x===n.x&&(y===n.top||y===n.bottom)||y===n.y&&Math.abs(x-n.x)===n.w/2-(['input','output'].includes(n.kind)?9:0);
  check(border(e.from,e.pts[0])&&border(e.to,e.pts.at(-1)),'disconnected arrow');
  check(!!e.answer===!!e.at,'label position');
  e.pts.slice(1).forEach(([x,y],j)=>{
   const [u,v]=e.pts[j];
   check((x===u)!==(y===v),'nonorthogonal line');
   check(Math.min(x,u)>=0&&Math.max(x,u)<=width&&Math.min(y,v)>=0&&Math.max(y,v)<=height,'out of bounds');
   segments.push({x,y,u,v});
   for(const n of nodes.filter(a=>a!==e.from&&a!==e.to&&a.kind!=='join')){
     const inside=Math.max(x,u)>n.x-n.w/2&&Math.min(x,u)<n.x+n.w/2&&Math.max(y,v)>n.top&&Math.min(y,v)<n.bottom;
     check(!inside,'wire through '+n.data.label);
   }
  })
 }
 for(const h of segments.filter(s=>s.y===s.v))for(const v of segments.filter(s=>s.x===s.u))
  check(!inRange(h.y,v.y,v.v)||!inRange(v.x,h.x,h.u),'wire crossing');
 check(frames[0].node===start&&frames.at(-1).node===end,'trace endpoints');
 const expected=item.output??projectResults[projects.indexOf(item)];
 assert.equal(frames.at(-1).printed,expected,item.slug);
 for(let i=1;i<frames.length;i++){
  let n=frames[i-1].node;
  for(const k of frames[i].wires){
   check(edges[k].from===n,'jump between frames');n=edges[k].to
  }
  check(n===frames[i].node,'unconnected step');
 }
}
console.log('Flowchart checks passed',counters);
