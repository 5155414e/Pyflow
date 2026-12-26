const fs=require('fs'),vm=require("vm"), path=require("path");
const read=f=>fs.readFileSync(''+f+'.js','utf8')
const {course,projects}=vm.runInNewContext(read('course')+read('projects')+';({course,projects})')
let runtime, results;
const ctx={loadPyodide:async()=>runtime,self:{location:"https://test/",postMessage:data=>{if(!data.ready)results=data}},importScripts:()=>{},URL};
vm.runInNewContext(read('runner'),ctx);
(async()=>{
 const {loadPyodide}=await import('./runtime/pyodide.mjs')
 runtime=await loadPyodide({indexURL:path.resolve('runtime')+'/'});
 let count=0,failed=0;
 async function test(name,code,stdin='',tests=[],expected){
   await ctx.self.onmessage({data:{code,stdin,tests,trace:true}})
   if(!results.states?.length||results.error||results.report.some(x=>!x[0])||expected!==undefined&&results.output!==expected){console.log(name,expected,results);failed++}
   count++
 }
 for(let m of course) for(let l of m.items){
    await test(l.title,l.code,l.stdin,[],l.output);
    await test(l.title,l.solution,l.stdin,[],l.goal)
 }
 for(let p of projects)await test(p.name,p.solution,'',p.tests)
 const programs=vm.runInNewContext(read('programs')+';programs')
 let checked=0
 for(let [key,levels] of Object.entries(programs))for(let p of levels){
    const selected=p.cases.length-1;
    for(let code of [p.solution,p.starter,"print("+JSON.stringify(p.cases[0].expected)+")"]){
      await ctx.self.onmessage({data:{code,selected,tests:[],cases:p.cases,features:p.features,strict:p.strict}})
      const ok=!results.error&&results.report.length===p.cases.length&&results.report.every(r=>r[0])
      if(ok!==(code===p.solution)){console.log(key,p.title,code===p.solution?'solution':'wrong code',JSON.stringify(results).slice(0,420));failed++}
      if(code===p.solution){
         if(results.output!==results.report?.[selected]?.[3]){console.log(key,p.title,'Wrong selected case');failed++}
         checked+=p.cases.length
      }
    }
    count++
 }
 console.log({count,checked,failed})
 process.exitCode=!!failed?1:0
})().catch(e=>{console.log(e);process.exitCode=1})
