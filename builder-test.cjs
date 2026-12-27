const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const base=fs.existsSync('public/blocks.js')?'public/':'';
require('./'+base+'python-editor.js');
const read=name=>fs.readFileSync(base+name+'.js','utf8');
const {course,projects,programs,Blocks,planDiagram}=vm.runInNewContext(['course','projects','programs','blocks'].map(read).join('\n')+';({course,projects,programs,Blocks,planDiagram})',{PyEditor:global.PyEditor});
const {fresh,change,generate,validate}=Blocks;
let num=0;
function verify(nodes){
 const {width,height,shapes,wires,slots,labels}=planDiagram(nodes);
 const ids=new Set();
 Blocks.walk(nodes,n=>{validate(n);ids.add(n.id)});
 assert.equal(shapes.length,ids.size+2);
 assert.equal(shapes[0].label,'Start');assert.equal(shapes.at(-1).label,'End');
 assert.equal(labels.length,shapes.filter(s=>s.type==='decision').length*2);
 let count=nodes.length+1;
 Blocks.walk(nodes,n=>{for(let k of ['yes','no'])if(n[k])count+=n[k].length+1});
 assert.equal(slots.length,count);
 for(const current of shapes){
   const {x,y,w,h}=current;
   assert(x>=w/2&&x+w/2<=width&&y>=h/2&&y+h/2<=height);
   for(const other of shapes)if(other!==current){
     assert(Math.abs(other.x-x)>=(w+other.w)/2||Math.abs(other.y-y)>=(h+other.h)/2,'Overlapping shapes')
   }
   for(const pos of slots)assert(Math.abs(pos.x-x)>=w/2+13||Math.abs(pos.y-y)>=h/2+13,'Overlapping insertion point');
 }
 for(const wire of wires)for(let j=1;j<wire.length;j++){
   let [x,y]=wire[j-1],[u,v]=wire[j];
   assert((x===u)!==(y===v),'Diagonal or missing line');
   for(let s of shapes){
     assert(!(Math.max(x,u)>s.x-s.w/2&&Math.min(x,u)<s.x+s.w/2&&Math.max(y,v)>s.y-s.h/2&&Math.min(y,v)<s.y+s.h/2),'Line through shape')
   }
 }
 const result=generate(nodes);
 assert(result.owners.every(id=>ids.has(id)));num++;return result.text
}
const routes=[...course.flatMap(m=>m.items),...projects,...Blocks.examples.map(([slug,stdin,code],i)=>({slug,stdin,code,output:['Even','28.27','55','120','4\n16\n36','2.0\n3.0','Stop\nMove\nStop'][i]}))];
let pairs=[];
for(let item of routes){
 const list=Blocks.read(item.code),code=verify(list);
 pairs.push([item.slug,item.code,code]);
 item.generated=code
}
const ast=spawnSync('python3',['-c','import ast,sys,json\nfor key,a,b in json.load(sys.stdin):\n assert ast.dump(ast.parse(a))==ast.dump(ast.parse(b)),key'],{input:JSON.stringify(pairs),encoding:'utf8'});
assert.equal(ast.status,0,ast.stderr);
const first=Blocks.read('total = 0\nfor i in range(5):\n    if i > 1:\n        total += i\nprint(total)');
const [start,loop,out]=first;const cond=loop.yes[0];
const moved=change(first,{type:'move',id:out.id,to:{parent:cond.id,arm:'no',index:0}});
assert.equal(verify(moved),'total = 0\nfor i in range(5):\n    if i > 1:\n        total += i\n    else:\n        print(total)');
const returned=change(moved,{type:'move',id:out.id,to:{parent:0,index:2}});
assert.equal(verify(returned),verify(first));
assert.throws(()=>change(first,{type:'move',id:loop.id,to:{parent:cond.id,arm:'yes',index:0}}));
assert.throws(()=>validate(fresh('if','n = 4')));
assert.throws(()=>validate(fresh('set','5','x')));
assert.throws(()=>validate(fresh('print','print(x)')));
assert.equal(verify([fresh('if','x == 2')]),'if x == 2:\n    pass');
assert.equal(verify([fresh('while','x > 0')]),'while x > 0:\n    pass');
assert.equal(verify([]),'');
assert.equal(verify(change(first,{type:'remove',id:loop.id})),'total = 0\nprint(total)');
assert.equal(verify(change(first,{type:'copy',id:loop.id})).split('for i').length,3);
const demo=Blocks.read('n = int(input())\nif n > 0:\n    print(n)\nelse:\n    print(-n)');
assert.equal(verify(change(demo,{type:'insert',node:fresh('set','n','n + 1'),to:{parent:0,index:1}})).split('\n')[1],'n = n + 1');
const all=Object.values(programs).flat();
for(let p of all)verify(Blocks.read(p.starter));
assert(!global.PyEditor.paint('print("<img src=x>")').includes('<img'));
assert(global.PyEditor.paint('if n:\n    print("A")').includes('py-leading'));
console.log({syntaxTrees:pairs.length,diagrams:num,practice:all.length});
(async()=>{
 const {loadPyodide}=await import('./'+base+'runtime/pyodide.mjs');
 const py=await loadPyodide({indexURL:path.resolve(base+'runtime')+'/'});
 let result;
 const ctx={loadPyodide:async()=>py,self:{location:'https://test/',postMessage:v=>{if(!v.ready)result=v}},importScripts:()=>{},URL};
 vm.runInNewContext(read('runner'),ctx);
 let tests=0;
 for(const row of routes.filter(r=>r.output!==undefined)){
   await ctx.self.onmessage({data:{code:row.generated,stdin:row.stdin,tests:[],trace:true}});
   assert(!result.error,row.slug+' '+result.error);
   assert.equal(result.output,row.output,row.slug);
   assert(result.states.length>0);tests++
 }
 console.log('Generated outputs and execution traces verified',tests)
})().catch(e=>{console.error(e);process.exitCode=1})

