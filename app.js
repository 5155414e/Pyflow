'use strict';
const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)];
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const prose=v=>String(v).split('\x60').map((s,i)=>i%2?'<code class="py-light">'+colour(s)+'</code>':esc(s)).join('');
const icon=(n,s=18)=>'<svg class="ic" aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||'')+'</svg>';
const ib=(a,i,l,c='',size=18)=>'<button type="button" class="iconbtn '+c+'" data-act="'+a+'" title="'+l+'" aria-label="'+l+'">'+icon(i,size)+'</button>';
const btn=(a,i,l,c='')=>'<button type="button" class="btn '+c+'" data-act="'+a+'">'+(i?icon(i,16):'')+l+'</button>';
const lessons=course.flatMap((m,mi)=>m.items.map((l,j)=>Object.assign(l,{mi,j})));
const sources=[
 ['a','30 Days of Python','Asabeneh/30-Days-Of-Python','Short daily exercises in variables, conditions, collections and data handling.'],
 ['b','Practical Python','dabeaz-course/practical-python','Practise reading tables, organising code and building programs from small functions.'],
 ['c','The Algorithms · Python','TheAlgorithms/Python','Compare your implementations of searching, sorting and graph traversal with alternative approaches.'],
 ['d','Project Based Learning','practical-tutorials/project-based-learning','Find a project you can adapt after finishing the guided builds.'],
 ['e','Advanced Python Mastery','dabeaz-course/python-mastery','Study how functions, objects, descriptors and metaclasses work together.'],
 ['f','CPython','python/cpython','Explore the reference interpreter, its compiler, its standard library and its tests.'],
 ['g','ML for Beginners','microsoft/ML-For-Beginners','Move from training data to regression, classification and model evaluation with real datasets.'],
 ['h','PyTorch Tutorials','pytorch/tutorials','Try automatic differentiation, neural networks, data loaders and optimisation on your computer.'],
 ['i','PythonRobotics','AtsushiSakai/PythonRobotics','Explore simulations of localisation, paths, feedback and arm motion.']
];
const docs={1:['appetite','Introduction'],2:['interpreter','The interpreter'],3:['introduction','First calculations'],4:['controlflow','Control flow'],5:['datastructures','Data structures'],6:['modules','Modules'],7:['inputoutput','Input and output'],8:['errors','Errors and exceptions'],9:['classes','Classes'],10:['stdlib','Standard library'],11:['stdlib2','Standard library II'],12:['venv','Virtual environments'],13:['whatnow','Next steps'],14:['interactive','Interactive mode'],15:['floatingpoint','Floating-point arithmetic'],16:['appendix','Appendix']};
const tutorial='https://docs.python.org/3/tutorial/';
const link=(url,s)=>'<a class="ext" rel="noopener noreferrer" href="'+url+'" target="_blank">'+esc(s)+icon('external-link',14)+'</a>';
const sourceLink=(id)=>{const s=sources.find(s=>s[0]===id);return s?link('https://github.com/'+s[2],s[1]):link(tutorial+docs[id][0]+'.html','Python · '+docs[id][1])};
let hasStorage=true;
const get=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('pyflow1.'+k))??fallback}catch{hasStorage=false;return fallback}};
const save=(k,v)=>{try{localStorage.setItem('pyflow1.'+k,JSON.stringify(v))}catch{hasStorage=false;notify('Storage unavailable. Changes will last for this visit only.')}};
const progress=get('progress',{done:[],saved:[],exercise:[],quiz:[],projects:[],last:lessons[0].slug});
const draft=get('draft',{}),inputs=get('inputs',{});
progress.passed??=[];
let page='',l,tab,project,current,mode='python',editorKey,editorDefault,toastID,flowTimer,flowIndex=-1,worker,running=false,runTimeout,attempts={},activeModule=0;
const dialog=$('#modal');
const done=(what,id=l.slug)=>progress[what].includes(id);
function mark(what,id,value=true){tracking.record(what+':'+id,value?'1':'0',true);save('progress',progress)}
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('on');clearTimeout(toastID);toastID=setTimeout(()=>$('#toast').classList.remove('on'),2700)}
function go(dest){if(location.hash==='#'+dest)render();else location.hash=dest}
const navLesson=()=>progress.resume?.startsWith('lesson/')?'#'+progress.resume:'#lesson/'+progress.last;
function nav(){
 const navitems=[['lesson','book-open','Course'],['builder','workflow','Builder'],['playground','square-terminal','Playground'],['projects','folder-open','Projects'],['resources','library','Resources']];
 $('#header').innerHTML='<div class="headin">'+ib('menu','menu','Open menu','hamb',23)+'<a class="brand" href="'+navLesson()+'"><img src="mark.svg" width="39" height="39" alt="">Pyflow</a><nav>'+
 navitems.map(([name,i,s])=>'<a '+(page===name?'class="selected" aria-current="page"':'')+' href="'+(name==='lesson'?navLesson():'#'+name)+'">'+icon(i,18)+s+'</a>').join('')+
 '</nav><div class="tools"><button class="search" data-act="search" aria-label="Search lessons">'+icon('search')+'<span>Search lessons</span><kbd>'+(navigator.platform.includes('Mac')?'⌘':'Ctrl')+' K</kbd></button>'+ib('saved','bookmark','Saved lessons','saved',21)+'<button data-act="profile" aria-label="My progress" title="My progress" class="avatar">Q</button></div></div>';
}
function progressHTML(){
 let n=progress.done.length,total=lessons.length*3,earned=lessons.reduce((sum,r)=>sum+passedCount(r.slug),0),p=Math.round(earned*1000/total)/10;
 return '<div class="ptop"><b>Course progress</b><strong>'+p+'%</strong></div><div class="meter"><div style="width:'+(earned/total*100)+'%"></div></div><span class="sub">'+n+' of '+lessons.length+' lessons completed</span><span class="programsum">'+earned+' of '+total+' programs passed</span>';
}
function sidebar(){
 const old=$('#side').scrollTop;
 $('#side').innerHTML='<div class="mobilelinks"><div>'+['Course','Builder','Playground','Projects','Resources'].map((s,i)=>'<a href="'+(i?'#'+s.toLowerCase():navLesson())+'">'+s+'</a>').join('')+'</div>'+ib('menu','x','Close menu')+'</div><div class="progress">'+progressHTML()+'</div>'+
 '<div class="coursehead">Course content'+ib('collapse','panel-left-close','Collapse sidebar','',17)+'</div><div class="sections">'+course.map((m,i)=>'<section class="module '+(i===activeModule?'open':'')+'"><button class="modhead '+(i===l.mi?'now':'')+'" data-act="module:'+i+'" aria-expanded="'+(activeModule===i)+'">'+icon(m.icon,18)+'<span>'+m.name+'</span>'+icon(i===activeModule?'chevron-up':'chevron-down',16)+'</button>'+
 (activeModule===i?'<div class="lessons">'+m.items.map(r=>'<a href="#lesson/'+r.slug+'" class="'+(r===l?'here ':'')+(done('done',r.slug)?'completed':'')+'" '+(r===l?'aria-current="page"':'')+'><i>'+(done('done',r.slug)?icon('check',12):'')+'</i><span>'+esc(r.title)+'</span>'+(passedCount(r.slug)>0&&passedCount(r.slug)<3?'<small class="fraction">'+passedCount(r.slug)+'/3</small>':'')+'</a>').join('')+'</div>':'')+'</section>').join('')+'</div>';
 $('#side').scrollTop=old;
}
const tabs=[['learn','book-open','Lesson'],['mistakes','triangle-alert','Common mistakes'],['practice','code-xml','Practice'],['quiz','list-checks','Quick quiz']];
function bookmark(){return ib('bookmark',done('saved')?'bookmark-check':'bookmark',done('saved')?'Remove from saved lessons':'Save lesson',done('saved')?'marked':'',21)}
function lessonPage(){
 let m=course[l.mi];
 const minutes=5+Math.floor(l.code.split('\n').length/4)+Math.floor(l.mi/3);
 return '<div class="lessonhead"><div class="crumb">'+ib('collapse','panel-left-open','Show sidebar','opener')+'<button data-act="contents">'+esc(m.name)+'</button>'+icon('chevron-right',15)+'<span>Lesson '+(l.j+1)+' of '+m.items.length+'</span><span class="duration">'+icon('clock',15)+minutes+' min</span></div><div class="bm">'+bookmark()+'</div>'+
 '<div class="headline"><div><h1>'+esc(l.title)+'</h1><p>'+prose(l.desc)+'</p></div><img src="cube'+(l.mi?'-'+m.icon:'')+'.svg" alt="" class="art" aria-hidden="true"></div></div>'+
 '<nav class="tabs" aria-label="Lesson sections">'+tabs.map(([id,i,s])=>'<a href="#lesson/'+l.slug+'/'+id+'" class="'+(tab===id?'selected':'')+'" '+(tab===id?'aria-current="page"':'')+'>'+icon(i,18)+'<span>'+s+'</span>'+(id==='mistakes'?'<em>3</em>':id==='practice'?'<em class="practicebadge">'+passedCount(l.slug)+'/3</em>':(id==='quiz'&&done('quiz'))?icon('circle-check',16):'')+'</a>').join('')+'</nav>'+
 '<article>'+({learn:learnView,mistakes:mistakesView,practice:practiceView,quiz:quizView}[tab]())+'</article>'+lessonFooter();
}
function heading(i,s,other=''){return '<div class="rowtitle"><h2>'+icon(i,22)+s+'</h2>'+other+'</div>'}
function readSteps(){return '<div class="breakdown">'+current.steps.map((s,i)=>'<div class="detail n'+i+'"><b>'+(i+1)+'</b><div><strong>'+esc(s[1])+'</strong><p>'+prose(s[2])+'</p></div></div>').join('')+'</div>'}
function sourcesView(){
 let r=l.refs.map(sourceLink);
 if(l.mi===12)r.push(link('https://docs.pytorch.org/tutorials/beginner/basics/intro.html','PyTorch · Learn the Basics'));
 return '<div class="sources">'+heading('library','Further reading')+r.join('')+'</div>'
}
function learnView(){return flowchart()+heading('code-xml','Code example','<button data-act="send" class="quiet">'+icon('square-terminal',16)+'Open in playground</button>')+editor('ex-'+l.slug,l.code,l.stdin)+
 '<div class="why">'+heading('lightbulb','Why use it?')+'<p>'+prose(l.why)+'</p></div>'+heading('list-tree','Step by step')+readSteps()+extensionLab()+sourcesView()}
function mistakesHTML(items){return '<div class="mistakes">'+items.map(([t,s])=>'<div>'+icon('triangle-alert',22)+'<div><strong>'+esc(t)+'</strong><p>'+prose(s)+'</p></div></div>').join('')+'</div>'}
function mistakesView(){return heading('triangle-alert','Common mistakes')+mistakesHTML(l.mistakes)+heading('code-xml','Test a change')+'<p>Try one of these mistakes in the example. Run it, read the result and correct the code. Reset restores the original.</p>'+editor('mistake-'+l.slug,l.code,l.stdin)}
function exerciseExtras(){return '<details class="answer"><summary>'+icon('eye')+'View solution'+icon('chevron-down')+'</summary><pre>'+colour(current.solution)+'</pre>'+btn('copyanswer','copy','Copy solution','border')+'</details>'}
const levelNames=['Normal','Intermediate','Advanced'];
let tier=0;
function passedCount(slug){
 let n=0;
 while(n<3&&progress.passed.includes(slug+':'+n))n++;
 return n;
}
function recalculate(){
 progress.done=lessons.filter(r=>passedCount(r.slug)===3).map(r=>r.slug);
}
function savedLabel(){return '<span class="savestate">'+icon('cloud-check',16)+'<span data-synced>'+esc(tracking.status())+'</span></span>'}
function programLink(r,level){return '#lesson/'+r.slug+'/practice/'+level}
function successLink(){
 const next=lessons[lessons.indexOf(l)+1];
 if(tier<2)return '<a class="btn primary" href="'+programLink(l,tier+1)+'">Start '+levelNames[tier+1]+'</a>';
 return next?'<a class="btn primary" href="#lesson/'+next.slug+'">Next lesson</a>':'<a class="btn primary" href="#projects">Explore projects</a>';
}
function levelNav(){
 const n=passedCount(l.slug);
 return '<div class="levels" aria-label="Program levels">'+levelNames.map((name,i)=>{
 const locked=n<i,cls='lv'+(tier===i?' chosen':'')+(n>i?' solved':'');
 let label='<i>'+(locked?icon('lock',15):i<n?icon('check',16):i+1)+'</i><span>'+name+'</span>';
 return locked?'<button disabled class="'+cls+'" title="Complete '+levelNames[i-1]+' first">'+label+'</button>':'<a class="'+cls+'" href="'+programLink(l,i)+'" '+(tier===i?'aria-current="step"':'')+'>'+label+'</a>'
 }).join('')+'</div>'
}
function oldPractice(){
 let key='pr-'+l.slug;
 return draft[key]===undefined?'':'<details class="answer"><summary>'+icon('history')+'Your earlier practice draft'+icon('chevron-down')+'</summary><p>'+prose(l.task)+'</p><pre>'+colour(draft[key])+'</pre></details>'
}
function outputText(value){
 return value===''?'<em class="emptyout">No output</em>':esc(value);
}
function pyValue(value){
 if(value===null)return 'None';
 if(Array.isArray(value))return '['+value.map(pyValue).join(', ')+']';
 if(typeof value==='boolean')return value?'True':'False';
 return typeof value==='string'?"'"+value.replace(/'/g,"\\'")+"'":String(value)
}
function testTable(rows,title,selectable=false){
 const header='<thead><tr><th scope="col">'+title+'</th><th scope="col">Expected output</th><th scope="col" class="actual">Your output</th></tr></thead>';
 const body=rows.map(([input,expected],i)=>{
  const radio=selectable?'<input type="radio" name="testInput" aria-label="Test '+(i+1)+'" value="'+i+'"'+(i===0?' checked':'')+'>':'';
  const pair='<div class="caseinput">'+radio+(title==='Program input'?'<pre>'+esc(input)+'</pre>':'<pre class="py-light">'+colour(input)+'</pre>')+'</div>';
  return '<tr><td>'+pair+'</td><td class="expectedcell"><pre>'+outputText(expected)+'</pre></td><td class="actual"></td></tr>'
 }).join('');
 return '<div class="cases'+(selectable?' selectable':'')+'" id="cases" tabindex="-1"><table aria-label="Test cases">'+header+'<tbody>'+body+'</tbody></table></div>'
}
function drawResults(report){
 const box=$('#cases');if(!box)return;
 box.classList.toggle('compared',!!report);
 $$('tbody .actual',box).forEach((cell,i)=>{
  const row=report?.[i];
  cell.innerHTML=!report?'':!row?'<em class="emptyout">Not run</em>':'<div class="casevalue '+(row[0]?'good':'retry')+'"><span role="img" aria-label="'+(row[0]?'Passed':'Failed')+'">'+icon(row[0]?'circle-check':'circle-x',17)+'</span><pre>'+outputText(row[3])+'</pre></div>';
 });
}
function compareButton(){return btn('compare','list-checks','Compare outputs','quiet comparebtn')}
function selectedTest(){return Number($('#cases input:checked')?.value||0)}
function expectedPanel(index){
 const test=programs[l.slug][tier].cases[index];
 return '<div class="exphead">Expected output · Test '+(index+1)+'</div><pre>'+outputText(test.expected)+'</pre>'
}
function caseEvents(){
 const box=$('#cases.selectable');if(!box)return;
 box.onclick=e=>{
  if(running||e.target.closest('input')||window.getSelection()?.toString())return;
  e.target.closest('tbody tr')?.querySelector('input')?.click();
 };
 box.onchange=()=>{
  clearTrace();
  $('.targetpanel').innerHTML=expectedPanel(selectedTest());
  $('#out').className='';
  $('#out').innerHTML='<span>Run code to see the result</span>';
 };
}
function practiceView(){
 const n=passedCount(l.slug),p=programs[l.slug][tier],first=p.cases[0];
 const doneHere=tier<n;
 const fields=testTable(p.cases.map(c=>[c.init||c.stdin.trimEnd(),c.expected]),first.init?'Provided variables':'Program input',true);
 return '<div class="programtop"><h2>'+icon('code-xml',22)+'Practice <span class="pc-count">'+n+' / 3</span></h2>'+savedLabel()+'</div>'+levelNav()+
 '<div class="programdesc"><h3>'+esc(p.title)+'</h3><p>'+prose(p.task)+'</p></div>'+fields+
 '<div class="practice-start"><p class="tipline">'+icon('info',15)+(first.init?'Use the variables shown. They are already set.':'Read the value with input().')+' Select a row to run that test. Choose Check program to test every row.</p>'+btn('practicebuilder','workflow','Build with flowchart','quiet')+'</div>'+
 editor('level-'+tier+'-'+l.slug,p.starter,first.stdin,'practice')+
 '<div id="results" aria-live="polite">'+(doneHere?'<div class="passedrow"><strong>'+icon('circle-check',17)+' '+levelNames[tier]+' passed</strong>'+successLink()+'</div>':'')+'</div>'+
 '<details class="hint"><summary>'+icon('lightbulb')+'Show a hint'+icon('chevron-down')+'</summary><p>'+prose(p.hint)+'</p></details><div id="reference">'+(doneHere?referenceView():'')+'</div>'+
 '<p class="muted">Pass all three levels to complete this lesson. You can revisit a passed level at any time.</p>'+oldPractice()
}
function referenceView(){return '<details class="answer"><summary>'+icon('eye')+'Compare with a solution'+icon('chevron-down')+'</summary><pre>'+colour(programs[l.slug][tier].solution)+'</pre></details>'}
function assessProgram(report,code){
 const n=passedCount(l.slug),p=programs[l.slug][tier];
 const tests=report.slice(0,p.cases.length),fail=tests.find(r=>!r[0]);
 const passed=tests.filter(r=>r[0]).length;
 const ok=report.length===p.cases.length&&passed===p.cases.length;
 const msg=$('#results');
 if(!ok){
  $('#verdict').innerHTML='<strong class="retry">'+passed+' of '+p.cases.length+' tests passed</strong>'+compareButton();
  msg.innerHTML=fail?'<div class="problem"><strong>Test '+(tests.indexOf(fail)+1)+' needs a change</strong><pre>'+esc(fail[1])+'</pre><div class="sample"><div><label>Expected output</label><pre>'+outputText(fail[2])+'</pre></div><div><label>Your output</label><pre>'+outputText(fail[3])+'</pre></div></div></div>':'<p class="problem">Your output matches. '+esc(report.at(-1)?.[2]||'Review the instructions.')+'</p>';
  return
 }
 if(tier>n)return;
 tracking.record('draft:'+editorKey,code);
 tracking.record('program:'+l.slug+':'+tier,'1',true);
 recalculate();
 const completed=passedCount(l.slug);
 if(completed>n)tracking.record('resume',programLink(l,Math.min(2,completed)).slice(1),true);
 save('progress',progress);sidebar();
 $('.pc-count').textContent=completed+' / 3';
 $('.levels').outerHTML=levelNav();$('.footer').outerHTML=lessonFooter();$('.practicebadge').textContent=completed+'/3';
 $('#reference').innerHTML=referenceView();
 $('#verdict').innerHTML='<strong class="good">'+passed+' of '+passed+' tests passed</strong>'+compareButton();
 msg.innerHTML='<div class="passedrow"><strong>'+icon('circle-check',17)+' '+(completed===3?'Lesson complete · 3/3':levelNames[tier]+' passed')+'</strong>'+successLink()+'</div>';
 msg.scrollIntoView({block:'nearest'});
}
function profile(){
 const started=lessons.filter(r=>passedCount(r.slug)>0&&passedCount(r.slug)<3);
 const recent=progress.resume||'lesson/'+progress.last;
 modal('My progress','<div class="stats">'+progressHTML()+savedLabel()+'<p>'+progress.quiz.length+' quizzes passed · '+progress.projects.length+' of '+projects.length+' projects completed</p>'+
 '<p class="muted">Each lesson counts after you pass Normal, Intermediate and Advanced. Your checked programs, practice drafts, project drafts, bookmarks and last lesson save automatically.</p>'+
 '<div class="actions">'+btn('sync','refresh-cw','Refresh progress','border')+'<a class="btn primary" href="#'+esc(recent)+'">Resume</a></div>'+
 (started.length?'<p><b>In progress</b></p>'+started.map(r=>'<a class="resultlink" href="'+programLink(r,passedCount(r.slug))+'"><span>'+esc(r.title)+'</span><small>'+passedCount(r.slug)+'/3</small></a>').join(''):'')+
 (progress.legacy.length?'<details class="hint"><summary>Previous course history ('+progress.legacy.length+')'+icon('chevron-down')+'</summary><p class="muted">Your earlier activity is kept here. Complete the new three programs to earn credit in the updated course.</p>'+lessonLinks(lessons.filter(r=>progress.legacy.includes(r.slug)))+'</details>':'')+'</div>');
}


function quizView(){
 const q=l.quiz,correct=1+(lessons.indexOf(l)*7+2)%3,chosen=attempts[l.slug],passed=chosen===1;
 return heading('list-checks','Quick quiz',done('quiz')?'<strong class="good">Passed</strong>':'')+'<div class="quiz"><h3>'+esc(q[0])+'</h3><pre>'+colour(l.code)+'</pre>'+
 [0,1,2].map((k)=>{let i=1+(k+4-correct)%3;return '<button class="choice '+(chosen===i?passed?'right':'wrong':'')+'" data-act="choice:'+i+'"><b>'+String.fromCharCode(65+k)+'</b><span>'+esc(q[i])+'</span>'+(chosen===i?icon(passed?'circle-check':'circle-x',20):'')+'</button>'}).join('')+
 '<div role="status">'+(chosen?'<div class="feedback '+(passed?'good':'retry')+'"><strong>'+(passed?'Correct. ':'Try again. ')+'</strong>'+prose(q[4])+'</div><div class="sample quizresult"><div><label>Correct answer</label><pre>'+esc(q[1])+'</pre></div><div><label>Expected output of the code as shown'+(l.stdin?' (input '+esc(l.stdin.trim())+')':'')+'</label><pre>'+outputText(l.output)+'</pre></div></div>':'')+'</div></div>'
}
function lessonFooter(){
 const ix=lessons.indexOf(l),next=lessons[ix+1],prev=lessons[ix-1],n=passedCount(l.slug);
 const action=n===3?'<strong class="good">'+icon('circle-check')+' Completed</strong>'+(next?'<a class="btn primary" href="#lesson/'+next.slug+'">Next lesson</a>':'<a class="btn primary" href="#projects">Explore projects</a>'):'<span class="requirement">'+n+' of 3 programs passed</span><a class="btn primary" data-act="jump" href="'+programLink(l,n)+'">'+(tab==='practice'&&tier===n?'Back to program':(n?'Continue ':'Start ')+levelNames[n])+'</a>';
 return '<div class="footer">'+(prev?'<a class="prev" href="#lesson/'+prev.slug+'">Previous lesson</a>':'')+action+'</div>';
}
let codeView=null;
function colour(text){return PyEditor.paint(String(text))}
function editbar(){
 return '<div class="editbar"><div>'+ib('ed:undo','undo-2','Undo','',16)+ib('ed:redo','redo-2','Redo','',16)+'<i></i>'+
 btn('ed:outdent','indent-decrease','Outdent','indentbutton')+btn('ed:indent','indent-increase','Indent','indentbutton')+
 ib('ed:comment','message-square','Toggle comment','remark',16)+'</div><span class="cursor-pos"></span><span class="edspaces">Spaces: 4</span></div>'
}
function codePosition(n,col){const f=$('.cursor-pos');if(f)f.textContent='Ln '+n+', Col '+col}
const python='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 32 32"><path fill="#77baff" d="M7 5Q7 1 16 1t8 5v6q0 4-5 4h-8q-5 0-5 6v2H4Q0 24 0 16t5-8h11V7H7Z"/><circle cx="11" cy="4.7" r="1.4" fill="#171c2a"/><path fill="#ffcf54" d="M25 27q0 4-9 4t-8-5v-6q0-3 5-3h8q5 0 5-6V8h2q4 0 4 8t-5 8H16v1h9Z"/><circle cx="21" cy="27.5" r="1.4" fill="#171c2a"/></svg>';
function editor(key,def,stdin='',type='python'){
 editorKey=key;editorDefault=def;mode=type;
 const code=draft[key]??def;const size=Math.min(19,Math.max(type==='lab'?15:type==='project'?9:type==='practice'?6:4,code.split('\n').length+1));
 const comparison=type==='practice'?'<section class="targetpanel" aria-live="polite">'+expectedPanel(0)+'</section>':'';
 const label=type==='practice'?levelNames[tier].toLowerCase()+'.py':type==='lab'?'playground.py':type==='project'?project.slug+'.py':'example.py';
 return '<div class="editor '+(type==='project'?'project-editor':type)+'" style="--rows:'+size+'"><div class="edtop"><div>'+python+'<span>'+label+'</span></div><div class="edtools">'+ib('reset','rotate-ccw','Reset code','',16)+ib('copy','copy','Copy code','',16)+btn('trace','list-tree','Trace','tracebtn')+btn('run','play','Run code','run')+'</div></div><div class="split"><div class="code-half"><div class="source cm-host"></div><textarea id="code" hidden>'+esc(code)+'</textarea>'+editbar()+'</div><div class="console">'+comparison+'<div>'+icon('terminal',16)+(type==='practice'?'Your output':'Output')+'</div><pre aria-live="polite" id="out"><span>Run code to see the result</span></pre></div></div>'+
 '<details class="stdin" '+(type==='practice'?'hidden ':'')+(stdin||inputs[key]?'open':'')+'><summary>'+icon('keyboard',16)+'Program input'+icon('chevron-down',15)+'</summary><textarea id="input" aria-label="Program input, one answer per line" placeholder="One answer per input() call" rows="2">'+esc(inputs[key]??stdin)+'</textarea></details></div><div id="tracer" hidden></div>'+
 (type==='practice'||type==='project'?'<div class="checkrow">'+btn('check','check-check',type==='project'?'Run tests':'Check program','primary')+'<div id="verdict" role="status"></div></div>':'')
}
function changeCode(){clearTrace(true);drawResults(null);draft[editorKey]=$('#code').value;save('draft',draft);if(mode==='practice'||mode==='project'){rememberRoute();tracking.record('draft:'+editorKey,draft[editorKey])}if($('#results'))$('#results').innerHTML='';if($('#verdict'))$('#verdict').innerHTML='';if(!running)$('#out').innerHTML='<span>Run code to see the result</span>';$('#out').className=''}
function editorEvents(){
 const ta=$('#code');if(!ta)return;
 caseEvents();
 codeView=PyEditor.mount($('.source'),ta.value,{position:codePosition,run:()=>run(),change:text=>{ta.value=text;changeCode()}});
 $('#input').oninput=e=>{inputs[editorKey]=e.target.value;save('inputs',inputs)};
}
function kill(){clearTimeout(runTimeout);worker?.terminate();worker=null;running=false}
function run(check=false,trace=false){
 const out=$('#out'),runBtn=$('.run'),v=$('#verdict'),checkBtn=$('[data-act=check]');
 function settle(){
   clearTimeout(runTimeout);running=false;runBtn.innerHTML=icon('play',16)+'Run code';$$('#cases input').forEach(el=>el.disabled=false);if(checkBtn)checkBtn.disabled=false;
 }
 function abort(reason){kill();settle();out.className='error';out.textContent=reason}
 clearTrace();
 if(running){abort('Stopped. You can edit and run again.');return}
 const code=$('#code').value,stdin=$('#input').value;
 const task=mode==='practice'?programs[l.slug][tier]:null;
 const selected=selectedTest(),example=task?.cases[selected];
 $$('#cases input').forEach(el=>el.disabled=true);
 if(check){drawResults(null);if($('#results'))$('#results').innerHTML=''}
 out.className='';out.textContent=worker?'Running…':'Starting Python 3.12…';runBtn.innerHTML=icon('square',15)+'Stop';
 if(v)v.innerHTML='';if(checkBtn)checkBtn.disabled=true;
 running=true;
 try{
 worker ||=new Worker('runner.js?v=3');
 runTimeout=setTimeout(()=>abort('Python took too long to start. Check your connection and run again.'),40000);
 worker.onerror=e=>abort('Could not start Python. Reload the page and try again. '+(e.message||''));
 worker.onmessage=e=>{
 const {ready,output,error,report,states,failed}=e.data;
 if(ready){out.textContent='Running…';clearTimeout(runTimeout);runTimeout=setTimeout(()=>abort('Stopped after 8 seconds. Check that your loops reach a stopping condition.'),8000);return}
 settle();
 if(failed){abort('Python could not finish this run. '+error);return}
 out.className=error?'error':'result';out.textContent=[output,error].filter(Boolean).join('\n')||(example?.expected===''?'No output':'Finished with no output. Use print() to display a value.');
 if(check&&v&&report&&code===$('#code').value&&stdin===$('#input').value)drawResults(report);
 if(trace)openTrace(states,code);
 if(error){
 const tip=Object.entries({NameError:'Check spelling and whether this name has been defined yet.',SyntaxError:'Look for a missing colon, quote, sign or bracket on this line or the one before it.',IndentationError:'Use four spaces for each block and align matching lines.',ZeroDivisionError:'Check whether the divisor can be zero.',TypeError:'Use print(type(value)) with your variable to check its type.',IndexError:'List positions run from zero to len(items) − 1.',ValueError:'Check the value and the format expected by the operation.',KeyError:'Check that the dictionary contains the key.',EOFError:'Open Program input and add one line per input() call.',ModuleNotFoundError:'This browser lab includes the core standard library. Extra packages may require local Python.'}).find(([k])=>error.includes(k));
 if(tip)out.textContent+='\n\n'+tip[1];
 if(check&&v)v.innerHTML='<strong class="retry">Fix the error in your code and check again.</strong>';
 return;
 }
 if(!check||!v)return;
 if(code!==$('#code').value||stdin!==$('#input').value){v.textContent='The code or input changed. Check again.';return}
 if(mode==='project'){
   const n=report.filter(r=>r[0]).length;
   v.innerHTML='<strong class="'+(n===report.length?'good':'retry')+'">'+n+' of '+report.length+' tests passed</strong>'+compareButton();
   if(n===report.length&&report.length===project.tests.length){mark('projects',project.slug);notify('Project completed')}
 }else{
  assessProgram(report,code);
 }
 };
 worker.postMessage({code,selected,stdin:example?.stdin??stdin,init:mode==='builder'?Builder.init():example?.init,cases:check?task?.cases:undefined,features:task?.features,strict:task?.strict,trace,tests:mode==='project'&&check?project.tests:[]})
 }catch(e){abort('Unable to start Python. '+e.message)}
}
let tracePos=0,traceStates=[],traceLines=[];
function clearTrace(fromTyping=false){if(traceStates.length&&!fromTyping)codeView?.mark([]);let el=$('#tracer');if(el){el.hidden=true;el.innerHTML=''}traceStates=[]}
function openTrace(states,code){
 if(!states?.length)return;
 traceStates=states.slice(0,120);traceLines=code.split('\n');
 const tr=$('#tracer');tr.hidden=false;
 tr.innerHTML='<div class="trhead"><strong>'+icon('list-tree')+'Code trace</strong><div>'+ib('traceprev','chevron-left','Previous instruction')+'<span id="trcount"></span>'+ib('tracenext','chevron-right','Next instruction')+ib('closetrace','x','Close trace')+'</div></div><input id="seek" aria-label="Trace step" type="range" min="1" max="'+traceStates.length+'" value="1"><div id="traceView" aria-live="polite"></div><p class="muted">Values are local to the current call. Move one step forward to see what a line changed.'+(states.length>120?' Showing the first 120 events.':'')+'</p>';
 $('#seek').oninput=e=>traceStep(+e.target.value-1);
 traceStep(0);tr.scrollIntoView({block:'nearest'})
}
function traceStep(pos){
 if(pos<0||pos>=traceStates.length)return;
 tracePos=pos;const [num,fn,ev,vars]=traceStates[pos],names=Object.entries(vars);
 if(page==='builder')Builder.follow(num);else codeView?.mark([num],true);
 $('#seek').value=pos+1;$('#trcount').textContent=(pos+1)+' / '+traceStates.length;
 $('[data-act=traceprev]').disabled=pos===0;$('[data-act=tracenext]').disabled=pos===traceStates.length-1;
 const label=ev==='line'?'Before line '+num:ev==='exception'?'Exception at line '+num:'Leaving '+(fn==='<module>'?'the script':'this call');
 $('#traceView').innerHTML='<div class="trline">'+esc(label)+' · '+esc(fn==='<module>'?'main program':fn)+'</div><pre>'+colour(traceLines[num-1]||'')+'</pre><div class="trvars">'+(names.map(([name,val])=>'<code class="py-light">'+colour(name+' = '+val)+'</code>').join('')||'<span>No values to display yet</span>')+'</div>';
}
function playground(){return '<div class="page"><h1>Playground</h1><p>Write and run Python 3.12 in your browser. Your draft stays on this device.</p>'+heading('square-terminal','Python editor',btn('download','download','Save .py','border'))+editor('lab','x = 5\nprint(x ** 2)\n','','lab')+'<p class="muted">Use Tab to indent, Shift + Tab to outdent and Ctrl or ⌘ + Enter to run. Program input takes one answer per line. Each run starts with fresh variable names. Files are temporary.</p><details class="hint"><summary>'+icon('info')+'What can I run?'+icon('chevron-down')+'</summary><p>The lab uses Pyodide, a browser build of CPython. The first run downloads about 14 MB. Use short, trusted scripts and the included standard library. Runs stop after eight seconds. For PyTorch, plotting, large datasets and other external libraries, use a local Python environment.</p></details></div>'}
function projectsPage(){
 if(!project)return '<div class="page"><h1>Projects</h1><p>Build something from scratch. Each project includes a plan, a starter file and tests for your solution.</p><div class="grid">'+projects.map(p=>'<a class="project" href="#projects/'+p.slug+'"><div><i>'+icon(p.icon,24)+'</i><span>'+(done('projects',p.slug)?'Completed':p.level)+'</span></div><h3>'+p.name+'</h3><p>'+p.desc+'</p><b>'+p.tests.length+' tests</b></a>').join('')+'</div></div>';
 const p=project;
 return '<div class="page"><a class="crumb" href="#projects">All projects</a><h1>'+esc(p.name)+'</h1><p>'+esc(p.task)+'</p>'+flowchart()+heading('list-checks','Test cases')+testTable(p.tests.map(([expr,result])=>[expr,pyValue(result)]),'Function call')+
 '<p class="tipline">'+icon('info',15)+'Your function should return the values shown. Use Run tests to compare them, or Run code to see what you print.</p>'+
 heading('code-xml','Your solution')+editor('project-'+p.slug,p.code,'','project')+
 exerciseExtras()+heading('triangle-alert','Common mistakes')+mistakesHTML(p.mistakes)+heading('book-open','Related modules')+p.modules.map(i=>'<a class="ext" href="#lesson/'+course[i].items[0].slug+'">'+course[i].name+'</a>').join('')+'</div>'
}
function resourcesPage(){
 return '<div class="page resources"><h1>Resources</h1><p>Use these readings alongside the lessons. The examples here are original, small exercises designed for a maths-first introduction.</p>'+heading('book-open','The official Python tutorial')+'<div class="ref">'+link(tutorial+'index.html','The Python Tutorial')+'<p>Begin with the browser lab if this is your first time programming. The official tutorial assumes some programming experience. It tracks the latest Python 3 release, while the lab uses Python 3.12.</p><div class="doclinks">'+Object.keys(docs).map(d=>link(tutorial+docs[d][0]+'.html',d+'. '+docs[d][1])).join('')+'</div></div>'+
 heading('workflow','Flowchart symbols')+'<div class="ref">'+link('https://qualifications.pearson.com/content/dam/pdf/GCSE/Computer%20Science/2016/teaching-and-learning-materials/Hodder-education-sample-chapter.pdf#page=11','Basic elements of flowcharts')+'<p>Start at the oval and follow the arrowheads. At a diamond choose one labelled path. A return arrow brings you back to a loop test. A dot joins paths before the next step.</p></div>'+
 heading('library','GitHub reading list')+sources.map(([id,name,repo,desc])=>'<div class="ref">'+sourceLink(id)+'<p>'+desc+'</p>'+(id==='b'?link('https://dabeaz-course.github.io/practical-python/','Published course notes'):id==='h'?link('https://docs.pytorch.org/tutorials/beginner/basics/intro.html','PyTorch quickstart'):id==='i'?link('https://atsushisakai.github.io/PythonRobotics/','Robotics textbook'):'')+'</div>').join('')+
 heading('info','About the lab')+'<p>Pyflow covers selected concepts from the tutorial and the repositories above. It does not reproduce entire repositories. Deep learning and robotics lessons use small Python models to explain the maths. For the full frameworks, follow the linked guides.</p><p>The <a href="#builder" class="quiet">flowchart builder</a> writes four spaces for each new level. Tap a + to insert an instruction. Choose Edit Python to change the code directly or use the indent and outdent controls. Functions and other advanced statements can stay together as one block.</p><p>Code runs in a browser worker. Keep personal information out of examples and only run code you trust. The flowchart builder saves drafts in this browser. Program progress, practice and project drafts, bookmarks, quiz results, playground and lesson examples are saved in this browser. This GitHub Pages version does not sync between devices.</p><details class="hint"><summary>Open-source credits'+icon('chevron-down')+'</summary><p>'+link('https://github.com/pyodide/pyodide/tree/0.27.7','Pyodide 0.27.7 source')+' '+link('https://github.com/python/cpython/tree/3.12','Python 3.12 source')+'</p>'+['pyodide','python','codemirror','icons','manrope','inter','mono'].map(s=>link('licenses/'+s+'.txt',s+' licence')).join('')+'</details></div>'
}
function closeMenu(){document.body.classList.remove('menu')}
function hideModal(){
 if(page==='builder')Builder.clearModal();
 if(dialog.open)dialog.close();
 const flow=$('.flow',dialog);if(flow){$('#flowph')?.replaceWith(flow);$('.exp',flow).innerHTML=icon('maximize-2',17);$('.exp',flow).title='Expand flowchart';$('.exp',flow).setAttribute('aria-label','Expand flowchart')}
 dialog.className='';dialog.innerHTML='';
}
function modal(title,body){hideModal();dialog.innerHTML='<div class="modalhead"><h2>'+title+'</h2>'+ib('close','x','Close')+'</div>'+body;dialog.showModal()}
function expandFlow(){
 if(dialog.open){hideModal();return}
 let f=$('.flow');f.insertAdjacentHTML('beforebegin','<div id="flowph"></div>');dialog.className='expanded';dialog.appendChild(f);$('.exp',f).innerHTML=icon('minimize-2',18);$('.exp',f).title='Close flowchart';$('.exp',f).setAttribute('aria-label','Close flowchart');dialog.showModal();
}
function lessonLinks(arr){return arr.map(r=>'<a class="resultlink" href="#lesson/'+r.slug+'">'+icon(course[r.mi].icon,20)+'<span><b>'+esc(r.title)+'</b><small>'+course[r.mi].name+' · Lesson '+(r.j+1)+'</small></span>'+icon(done('done',r.slug)?'circle-check':'chevron-right',17)+'</a>').join('')}
function search(){
 modal('Search lessons','<input type="search" id="query" placeholder="Try variables, lists or robotics" aria-label="Search by topic"><div class="results"></div>');
 const q=$('#query');q.focus();
 const update=()=>{let t=q.value.toLowerCase().trim(),a=lessons.filter(r=>[r.title,r.desc,course[r.mi].name,r.why,r.code,...r.mistakes.flat()].join(' ').toLowerCase().includes(t)).sort((a,b)=>Number(b.title.toLowerCase().includes(t))-Number(a.title.toLowerCase().includes(t)));
 $('.results').innerHTML=lessonLinks(a)||'<p>No matching lessons. Try a shorter search.</p>';$('.results').scrollTop=0};
 q.oninput=update;q.onkeydown=e=>{if(e.key==='Enter')$('.resultlink')?.click()};update()
}
function rememberRoute(){
 if(page==='lesson'||project){
   const where=project?'projects/'+project.slug:'lesson/'+l.slug+'/'+tab+(tab==='practice'?'/'+tier:'');
   tracking.record('resume',where,true)
 }
}
function render(silent=false){
 if(silent&&page==='builder'&&location.hash==='#builder'&&$('#buildpage')){sidebar();return}
 codeView?.destroy();codeView=null;
 if(page==='builder')Builder.unmount();
 hideModal();closeMenu();stopFlow();flowIndex=-1;if(running)kill();
 const [route,slug,t,level]=location.hash.slice(1).split('/');
 page=['projects','builder','playground','resources'].includes(route)?route:'lesson';
 l=lessons.find(x=>x.slug===(page==='lesson'&&slug?slug:progress.last))||lessons[0];
 project=page==='projects'?projects.find(x=>x.slug===slug):null;
 current=project||l;
 tab=tabs.some(([id])=>id===t)?t:'learn';
 activeModule=l.mi;
 const unlocked=Math.min(2,passedCount(l.slug));
 tier=level!==undefined&&['0','1','2'].includes(level)?Math.min(+level,unlocked):unlocked;
 if(!silent&&page==='lesson'&&tab==='practice'&&level!==undefined&&level!==String(tier))history.replaceState(null,'',programLink(l,tier));
 progress.last=l.slug;
 if(!silent)rememberRoute();
 save('progress',progress);
 document.body.classList.toggle('wide',page!=='lesson');
 document.body.classList.toggle('building',page==='builder');
 nav();sidebar();
 $('#main').innerHTML=({lesson:lessonPage,builder:Builder.page,playground,projects:projectsPage,resources:resourcesPage}[page])();
 document.title=(page==='lesson'?l.title:project?.name||page[0].toUpperCase()+page.slice(1))+' · Pyflow';
 if(page==='builder')Builder.mount();else editorEvents();if(!silent)window.scrollTo(0,0);
 if(page==='lesson'){
  const side=$('#side'),r=$('.here');
  if(r&&side.clientHeight){const pos=r.getBoundingClientRect().top-side.getBoundingClientRect().top;if(pos<0||pos+r.offsetHeight>side.clientHeight-30)side.scrollTop+=pos-180;}
  const active=$('.tabs .selected');if(active.offsetLeft+active.clientWidth>$('.tabs').clientWidth)$('.tabs').scrollLeft=active.offsetLeft-40;
 }
}
async function copyText(txt){
 try{await navigator.clipboard.writeText(txt);notify('Code copied')}catch{let temp=document.createElement('textarea');temp.value=txt;document.body.append(temp);temp.select();const copied=document.execCommand('copy');temp.remove();notify(copied?'Code copied':'Select your code to copy it manually.')}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a){if(a.hash&&a.origin===location.origin){hideModal();closeMenu();if(a.hash===location.hash){if(a.dataset.act==='jump')$('.programdesc')?.scrollIntoView({block:'center'});else render()}}return}
 if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)hideModal()}
 const b=e.target.closest('[data-act]');if(!b)return;
 const [act,val]=b.dataset.act.split(':'),n=Number(val);
 switch(act){
 case 'menu':if(document.body.classList.toggle('menu')){const side=$('#side'),r=$('.here');if(r&&r.getBoundingClientRect().bottom>side.clientHeight-30)side.scrollTop+=r.getBoundingClientRect().top-185}break;
 case 'collapse':document.body.classList.toggle('collapsed');break;
 case 'module':{
 const side=$('#side'),top=b.getBoundingClientRect().top;
 activeModule=activeModule===n?-1:n;sidebar();
 const next=$$('[data-act^="module:"]')[n];side.scrollTop+=next.getBoundingClientRect().top-Math.min(top,window.innerHeight-180);next.focus({preventScroll:true});break}
 case 'contents':modal(course[l.mi].name,'<div class="results">'+lessonLinks(course[l.mi].items)+'</div>');break;
 case 'close':hideModal();break;
 case 'search':search();break;
 case 'saved':modal('Saved lessons','<div class="results">'+(lessonLinks(lessons.filter(r=>done('saved',r.slug)))||'<p>Use the bookmark next to a lesson title to save it here.</p>')+'</div>');break;
 case 'bookmark':mark('saved',l.slug,!done('saved'));$('.bm').innerHTML=bookmark();notify(done('saved')?'Lesson saved':'Removed from saved lessons');break;
 case 'profile':profile();break;
 case 'sync':b.disabled=true;b.textContent='Checking…';tracking.pull().finally(()=>{if(b.isConnected&&dialog.open){if(!running)render(true);profile()}});break;
 case 'choice':attempts[l.slug]=n;if(n===1)mark('quiz',l.slug);$('article').innerHTML=quizView();$('.feedback').scrollIntoView({block:'nearest'});break;
 case 'practicebuilder':Builder.practice();break;
 case 'openbuilder':Builder.openExample(current);break;
 case 'play':playFlow();break;
 case 'step':inspectStep(n);break;
 case 'forwardstep':showStep(Math.min(flowIndex+1,chart.frames.length-1));break;
 case 'backstep':showStep(Math.max(0,flowIndex-1));break;
 case 'endflow':showStep(-1);break;
 case 'expand':expandFlow();break;
 case 'fit':toggleFlowFit(b);break;
 case 'send':if(draft.lab&&draft.lab!==$('#code').value){modal('Replace playground draft?','<p>This replaces the code and input in your playground. The original stays in its own workspace.</p><div class="actions">'+btn('close','','Cancel','border')+btn('replace','','Replace draft','primary')+'</div>');break}
 case 'replace':draft.lab=$('#code').value;inputs.lab=$('#input').value;save('inputs',inputs);save('draft',draft);go('playground');break;
 case 'ed':codeView?.action(val);break;
 case 'run':run();break;
 case 'trace':if(!running)run(false,true);break;
 case 'traceprev':traceStep(tracePos-1);break;
 case 'tracenext':traceStep(tracePos+1);break;
 case 'closetrace':clearTrace();break;
 case 'check':run(true);break;
 case 'compare':$('#cases').focus({preventScroll:true});$('#cases').scrollIntoView({block:'start'});break;
 case 'copy':copyText($('#code').value);break;
 case 'copylab':copyText(extensionLabs[l.slug][4]);break;case 'copyanswer':copyText(current.solution);break;
 case 'reset':if($('#code').value===editorDefault&&$('#input').value===(mode==='lab'?'':current.stdin||'')){notify('Already at the starting code');break}
 modal('Reset code?','<p>This will replace your changes with the original code and input.</p><div class="actions">'+btn('close','','Cancel','border')+btn('doreset','rotate-ccw','Reset code','primary')+'</div>');break;
 case 'doreset':hideModal();if(running)run();$('#code').value=editorDefault;codeView?.set(editorDefault);$('#input').value=mode==='lab'?'':current.stdin||'';$('#input').dispatchEvent(new Event('input'));changeCode();notify('Code reset');break;
 case 'download':{let url=URL.createObjectURL(new Blob([$('#code').value],{type:'text/plain'}));let a=document.createElement('a');a.href=url;a.download=page==='builder'?'flowchart.py':'playground.py';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);break}
 }
});
dialog.addEventListener('cancel',e=>{e.preventDefault();hideModal()});
document.addEventListener('keydown',e=>{
 if((e.key==='Enter'||e.key===' ')&&e.target.closest('.fc-symbol')){
   e.preventDefault();inspectStep(Number(e.target.closest('.fc-symbol').dataset.act.split(':')[1]));return
 }
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
 if(e.key==='Escape')closeMenu();
 if(e.key==='/'&&!dialog.open&&!e.target.closest('textarea,input,[contenteditable],.cm-editor,select')){e.preventDefault();search()}
});
window.addEventListener('hashchange',()=>render());tracking.start();
