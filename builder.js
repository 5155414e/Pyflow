'use strict';
const Builder=(()=>{
 let book,doc,history=[],future=[],plan,source,resize,drag,moving=0,focus=0,zoom=1,mini=null,active=false;
 const {kinds,locate,clone,generate,read}=Blocks;
 const b=(act,i,title,cls='btn border')=>'<button type="button" class="'+cls+'" data-b="'+act+'">'+(i?icon(i,17):'')+title+'</button>';
 const tool=(act,i,title)=>'<button type="button" class="iconbtn" data-b="'+act+'" aria-label="'+title+'" title="'+title+'">'+icon(i,18)+'</button>';
 const keys=Object.keys(kinds);
 function palette(){
   return keys.map(k=>'<button class="btile kind-'+k+'" draggable="false" data-kind="'+k+'" data-b="add:'+k+'" aria-label="Add '+kinds[k][0].toLowerCase()+'">'+
    '<span class="bt-icon">'+icon(kinds[k][3],19)+'</span><span><b>'+kinds[k][0]+'</b><small>'+kinds[k][1]+'</small></span>'+icon('grip-vertical',15)+'</button>').join('')
 }
 function page(){
   mode='builder';editorKey='builder';
   return '<div id="buildpage"><div class="bhead"><div><h1>Flowchart builder</h1><p>Drag an instruction to a <b>+</b> or tap a shape to edit it. Python updates as you build.</p></div><div class="bactions">'+
     b('charts','folder-open','My charts')+b('examples','layout-template','Examples')+b('new','plus','New chart','btn primary')+'</div></div>'+
     '<section class="b-exercise" hidden></section><div class="bstudio"><div class="bpalette"><div class="bp-title"><h2>Instructions</h2>'+tool('help','circle-help','Builder help')+'</div><div class="bitems">'+palette()+'</div><p>Click an instruction to add it before End.</p></div>'+
     '<section class="bchart" aria-label="Editable flowchart"><div class="bbar">'+b('rename','','','b-name')+'<div>'+tool('undo','undo-2','Undo chart change')+tool('redo','redo-2','Redo chart change')+'</div></div>'+
     '<div class="b-banner" hidden></div><div class="bviewport" tabindex="0" aria-label="Flowchart workspace"><div class="bpaper"><div class="bcanvas"></div></div></div>'+
     '<div class="bfoot"><span class="b-saved" role="status"></span><div>'+tool('less','zoom-out','Zoom out')+b('fit','','100%','bscale')+tool('more','zoom-in','Zoom in')+tool('fit','scan','Fit flowchart')+'</div></div></section>'+
     '<section class="bpython editor" aria-label="Generated Python"><div class="edtop"><div>'+python+'<h2>Python</h2></div><div class="edtools">'+ib('copy','copy','Copy code','',16)+ib('download','download','Save .py','',17)+btn('trace','list-tree','Trace','tracebtn')+btn('run','play','Run code','run')+'</div></div>'+
     '<div class="b-code cm-host"></div><textarea id="code" hidden></textarea><div class="b-editbar">'+b('editpy','pencil-line','Edit Python','b-editpy')+btn('send','square-terminal','Open in playground','b-send')+'</div>'+
     '<details class="stdin"><summary>'+icon('keyboard',16)+'Program input'+icon('chevron-down',15)+'</summary><textarea id="input" aria-label="Program input, one answer per line" rows="2" placeholder="One answer for each input()"></textarea></details>'+
     '<div class="console"><div>'+icon('terminal',16)+'Output</div><pre aria-live="polite" id="out"></pre></div></section></div>'+
     '<div id="tracer" hidden></div></div>'
 }
 function restore(){
   if(book)return;
   book=get('builder-v1',{docs:[],active:0});
   try{
     book.docs.forEach(d=>{Blocks.check(d.nodes);if(typeof d.input!=='string'||typeof d.name!=='string')throw Error()});
     doc=book.docs.find(d=>d.id===book.active)||book.docs[0]
   }catch{book={docs:[],active:0}}
 }
 function persist(){
   book.active=doc.id;
   save('builder-v1',book);
   const label=$('.b-saved');
   if(label)label.innerHTML=icon(hasStorage?'circle-check':'triangle-alert',15)+(hasStorage?'Saved in this browser':'Keep this tab open')
 }
 function choose(item){
   doc=item;history=[];future=[];focus=moving=0;zoom=1;
   persist();if(active)paint(true)
 }
 function newChart(name,stdin='',code='',target=null){
   const nodes=read(code);
   const prior=book.docs.find(d=>d.name===name&&d.input===stdin&&JSON.stringify(d.target||null)===JSON.stringify(target)&&generate(d.nodes).text===generate(nodes).text);
   if(prior&&(code||target)){choose(prior);return}
   let index=2,title=name;
   while(book.docs.some(d=>d.name===title))title=name+' '+index++;
   const item={name:title,target,id:Math.max(0,...book.docs.map(d=>d.id))+1,input:stdin,nodes};
   book.docs.unshift(item);choose(item)
 }
 function openExample(item){
   restore();
   try{
     newChart(item.title||item.name,item.stdin||'',item.code,project?{project:project.slug}:null);
     go('builder')
   }catch(e){notify(e.message)}
 }
 function practice(){
   restore();
   const p=programs[l.slug][tier],row=selectedTest(),target={lesson:l.slug,tier,row};
   const text=$('#code').value;
   try{
     newChart(p.title,p.cases[row].stdin,text.trim()==='# Write your program here'?'':text,target);
     go('builder')
   }catch(e){notify(e.message)}
 }
 function targetInfo(){
   const t=doc?.target;if(!t)return;
   if(t.project){
     const p=projects.find(p=>p.slug===t.project);
     if(p)return {label:'project',key:'project-'+p.slug,route:'projects/'+p.slug}
   }
   const p=programs[t.lesson]?.[t.tier];
   if(!p||!p.cases[t.row])return;
   return {label:'practice',key:'level-'+t.tier+'-'+t.lesson,route:'lesson/'+t.lesson+'/practice/'+t.tier,p,test:p.cases[t.row]}
 }
 function showTask(){
   const info=targetInfo(),box=$('.b-exercise');
   box.hidden=!info;
   if(!info){box.innerHTML='';return}
   const test=info.test;
   box.innerHTML='<div><strong>'+esc(info.p?.title||doc.name)+'</strong>'+
     (test?'<p>'+prose(info.p.task)+'</p><div class="b-test"><span>Test '+(doc.target.row+1)+'</span><span>'+(test.init?'Given variables':'Sample input')+'</span><pre class="py-light">'+(test.init?colour(test.init):esc(test.stdin.trimEnd()))+'</pre><span>Expected output</span><pre>'+outputText(test.expected)+'</pre></div>':'<p>Build your function here and send it to the project to run the tests.</p>')+
     '</div>'+b('transfer','file-code-2','Use in '+info.label,'btn primary');
 }
 function transfer(){
   const info=targetInfo();if(!info)return;
   const apply=()=>{
     draft[info.key]=source.text;save('draft',draft);tracking.record('draft:'+info.key,source.text,true);
     hideModal();go(info.route)
   };
   if(!draft[info.key]||draft[info.key]===source.text){apply();return}
   panel('Replace the current draft?','<p>Use the chart’s Python in this '+info.label+'? This will replace the code saved in that editor. Your chart will stay in My charts.</p><div class="actions">'+btn('close','','Cancel','border')+b('confirm','','Use this code','btn primary')+'</div>');
   dialog.onclick=e=>{if(e.target.closest('[data-b=confirm]'))apply()}
 }
 function updateDoc(changes,selected=0){
   history.push(clone(doc));if(history.length>50)history.shift();
   future=[];Object.assign(doc,changes);moving=0;focus=selected;
   paint()
 }
 function undo(redo=false){
   const from=redo?future:history,to=redo?history:future;
   if(!from.length)return;
   const title=doc.name;
   to.push(clone(doc));Object.assign(doc,from.pop(),{name:title});focus=moving=0;paint()
 }
 function change(action){
   try{
     const nodes=Blocks.change(doc.nodes,action);
     if(action.type==='insert'&&action.node.k==='input'&&action.sample!==undefined){
       const order=[];
       Blocks.walk(nodes,n=>{if(n.k==='input')order.push(n.id)});
       let values=doc.input?doc.input.split('\n'):[];
       const at=order.indexOf(action.node.id);
       while(values.length<at)values.push('');
       values.splice(at,0,action.sample);
       updateDoc({nodes,input:values.join('\n')},action.node.id);
     }else{
       updateDoc({nodes},action.type==='remove'?0:action.node?.id||action.id)
     }
     return true
   }catch(e){error(e.message);return false}
 }
 function error(message){
   const area=$('.b-error',dialog);
   if(area)area.textContent=message;else notify(message)
 }
 function resetOutput(){
   if(running)run();
   clearTrace();$('#out').className='';$('#out').innerHTML='<span>Run code to see the result</span>'
 }
 function paint(initial=false){
   resetOutput();
   source=generate(doc.nodes);plan=planDiagram(doc.nodes);
   $('#code').value=source.text;
   codeView.set(source.text);
   $('.b-name').innerHTML='<span>'+esc(doc.name)+'</span>'+icon('pencil',15);
   $('.b-name').title='Rename chart';
   $('#input').value=doc.input;
   $('.stdin').open=!!(doc.input||/\binput\s*\(/.test(source.text));
   $('[data-b=undo]').disabled=!history.length;$('[data-b=redo]').disabled=!future.length;
   $('.bcanvas').innerHTML=drawing();
   persist();showTask();banner();size(initial);select(focus,true);
   if(initial)$('.bviewport').scrollTop=0
 }
 function drawing(){
   const {width,height,shapes,wires,joins,labels,slots}=plan;
   const paths=wires.map(pts=>{
     const join=joins.some(([x,y])=>x===pts.at(-1)[0]&&y===pts.at(-1)[1]);
     let extra='';
     for(let i=1;i<pts.length;i++){
       const [x,y]=pts[i],dy=y-pts[i-1][1];
       if(Math.abs(dy)>115&&x===pts[i-1][0]){
         const m=y-dy/2;
         extra+='<path class="b-chevron" d="M'+(x-4)+' '+(m-Math.sign(dy)*5)+'L'+x+' '+m+'L'+(x+4)+' '+(m-Math.sign(dy)*5)+'"/>'
       }
     }
     return '<path marker-end="url(#b-'+(join?'merge':'tip')+')" d="M'+pts.map(p=>p.join(' ')).join('L')+'"/>'+extra
   }).join('');
   const connectors='<svg aria-hidden="true" width="'+width+'" height="'+height+'" class="b-wires"><defs><marker id="b-tip" markerWidth="9" markerHeight="9" orient="auto" refX="8" refY="4.5" markerUnits="userSpaceOnUse"><path d="M0 0L8 4.5 0 9Z" fill="#676b89"/></marker><marker id="b-merge" markerWidth="12" markerHeight="9" orient="auto" refX="11" refY="4.5" markerUnits="userSpaceOnUse"><path d="M0 0L8 4.5 0 9Z" fill="#676b89"/></marker></defs>'+
    '<g fill="none" stroke="#676b89" stroke-linejoin="round" stroke-width="1.8">'+paths+'</g>'+
    joins.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#676b89"/>').join('')+
    labels.map(({x,y,text})=>'<text x="'+x+'" y="'+(y+4)+'" class="b-yn b-'+text+'">'+text+'</text>').join('')+'</svg>';
   const place=(x,y)=>'left:'+x+'px;top:'+y+'px;';
   const markup=shapes.map(({x,y,w,h,n,label,words,type})=>{
     const tag=n?'button':'div';
     const attr=n?' draggable="false" data-node="'+n.id+'" data-b="node:'+n.id+'" title="'+esc(label)+'" aria-label="Edit '+esc(kinds[n.k][0].toLowerCase()+', '+label)+'"':'';
     const ok=type==='terminal';
     return '<'+tag+attr+' class="b-node fc-'+type+(ok?' endpoint':'')+'" style="'+place(x,y)+'width:'+w+'px;height:'+h+'px"><svg class="fc-shape" width="'+w+'" height="'+h+'" viewBox="'+(-w/2)+' '+(-h/2)+' '+w+' '+h+'" aria-hidden="true">'+flowShape(type,w,h)+'</svg><span>'+words.map(esc).join('<br>')+'</span></'+tag+'>'
   }).join('');
   const spots=slots.map(({x,y,parent,arm,index},i)=>{
     const n=parent&&locate(doc.nodes,parent).n;
     const where=n?(n.k==='if'?(arm==='yes'?'Yes branch':'No branch'):'loop body')+' of '+Blocks.label(n):'main flow';
     return '<button class="b-slot" style="'+place(x,y)+'" data-slot="'+i+'" data-b="slot:'+i+'" title="Insert instruction" aria-label="Insert in '+esc(where)+', position '+(index+1)+'">'+icon('plus',15)+'</button>'
   }).join('');
   return connectors+markup+spots
 }
 function size(center=false){
   const {width,height}=plan,v=$('.bviewport'),paper=$('.bpaper'),layer=$('.bcanvas');
   const offsetX=(v.scrollLeft+v.clientWidth/2)/(paper.offsetWidth||width);
   const offsetY=(v.scrollTop+v.clientHeight/2)/(paper.offsetHeight||height);
   if(center)zoom=Math.max(.72,Math.min(1,(v.clientWidth-6)/width,Math.max(.82,(v.clientHeight-8)/height)));
   const scale=Math.min(2,Math.max(.2,zoom));
   Object.assign(paper.style,{width:Math.round(width*scale)+'px',height:Math.round(height*scale)+'px'});
   Object.assign(layer.style,{width:width+'px',height:height+'px',transform:'scale('+scale+')'});
   $('.bscale').textContent=Math.round(scale*100)+'%';$('.bscale').title='Fit flowchart';
   v.scrollLeft=(center ? .5 : offsetX)*paper.offsetWidth-v.clientWidth/2;
   if(!center)v.scrollTop=offsetY*paper.offsetHeight-v.clientHeight/2;
 }
 function select(id,reveal=false,lines=null){
   focus=id;
   for(const el of $$('[data-node]'))el.classList.toggle('matched',+el.dataset.node===id);
   codeView.mark(lines||source.owners.flatMap((o,i)=>o===id?[i+1]:[]),reveal);
   const el=$('.b-node.matched');
   if(el&&reveal){
     const v=$('.bviewport'),bounds=v.getBoundingClientRect(),r=el.getBoundingClientRect();
     if(r.top<bounds.top+8||r.bottom>bounds.bottom-8)v.scrollTop+=(r.top+r.bottom-bounds.top-bounds.bottom)/2;
     if(r.left<bounds.left+8||r.right>bounds.right-8)v.scrollLeft+=(r.left+r.right-bounds.left-bounds.right)/2
   }
 }
 function follow(num){select(source.owners[num-1]||0,true,[num])}
 function banner(){
    const area=$('.b-banner');
    area.hidden=!moving;
    $('.bchart').classList.toggle('moving',!!moving);
    area.innerHTML=moving?'Choose a + to move the instruction.'+b('cancelmove','','Cancel','quiet'):''
 }
 function clearModal(){
    mini?.destroy();mini=null;
    dialog.onclick=dialog.onsubmit=dialog.oninput=null
 }
 function panel(title,html){
   modal(title,html);dialog.classList.add('b-modal')
 }
 function showCharts(){
   panel('My charts','<p>Saved in this browser. Open any chart to continue.</p><div class="b-files">'+book.docs.map(d=>
     '<div>'+b('load:'+d.id,'workflow','<span>'+esc(d.name)+'</span>'+(doc===d?'<small>Open</small>':''),'b-file')+
     (doc!==d?tool('discard:'+d.id,'trash-2','Delete chart '+esc(d.name)):'')+'</div>').join('')+'</div>');
   dialog.onclick=e=>{
     const x=e.target.closest('[data-b]');if(!x)return;
     const [a,i]=x.dataset.b.split(':'),item=book.docs.find(d=>d.id===+i);
     if(a==='load'){hideModal();choose(item)}
     if(a==='discard'){
       panel('Delete this chart?','<p>Remove “'+esc(item.name)+'” from this browser? This cannot be undone.</p><div class="actions">'+btn('close','','Cancel','border')+b('confirm','','Delete chart','btn b-remove')+'</div>');
       dialog.onclick=ev=>{if(ev.target.closest('[data-b=confirm]')){book.docs=book.docs.filter(d=>d!==item);persist();showCharts()}}
     }
   }
 }
 function nameForm(fresh=false){
   panel(fresh?'New chart':'Rename chart','<form><label class="b-field">Chart name<input id="chartname" value="'+(fresh?'':esc(doc.name))+'" placeholder="My flowchart" maxlength="60" autocomplete="off"></label><div class="actions">'+btn('close','','Cancel','border')+'<button class="btn primary">'+(fresh?'Create chart':'Save name')+'</button></div></form>');
   $('#chartname').focus();$('#chartname').select();
   dialog.onsubmit=e=>{e.preventDefault();let name=$('#chartname').value.trim()||'My flowchart';hideModal();if(fresh)newChart(name);else{doc.name=name;$('.b-name span').textContent=name;persist()}}
 }
 function examples(){
   panel('Try an example','<p>Start with a working program. Your current chart stays in My charts.</p><div class="b-files">'+Blocks.examples.map(([name],i)=>'<div>'+b('example:'+i,['binary','circle','sigma','calculator','repeat','git-branch','bot'][i],esc(name),'b-file')+'</div>').join('')+'</div>');
   dialog.onclick=e=>{const t=e.target.closest('[data-b]');if(t){hideModal();newChart(...Blocks.examples[+t.dataset.b.split(':')[1]])}}
 }
 function help(){
   panel('Build a Python program','<div class="b-help"><p><strong>1. Place an instruction.</strong> Drag it to a + or tap a + to choose an instruction. Click a shape to change its values, duplicate it or move it to another +.</p><p><strong>2. Choose a path.</strong> Put steps on the Yes or No side of a decision, or inside a loop. Move them below the point where paths meet to run them after the decision or loop.</p><p><strong>3. Read the code.</strong> Each level adds four spaces. An empty required block uses <code>pass</code>, which does nothing. A decision with no steps on the No side needs no <code>else</code>.</p><p><strong>4. Test it.</strong> Add one line in Program input for each read. Run the code or choose Trace to follow the actual path. Select a Python line to find its shape.</p></div>')
 }

 function codeDialog(value,apply,whole=false,tools=''){
   panel(whole?'Edit Python':'Python block','<p>'+(whole?'Apply to rebuild the flowchart. Functions, classes and other advanced statements stay together in editable Python blocks.':'Use a complete Python statement or a group of lines. Pyflow indents this whole block for its position on the chart.')+'</p>'+
     '<form><div class="b-mini editor"><div class="b-scratch cm-host"></div>'+editbar()+'</div><p class="b-error" role="alert"></p>'+tools+
     '<div class="actions">'+btn('close','','Cancel','border')+'<button class="btn primary">'+(whole?'Apply to chart':'Save block')+'</button></div></form>');
   dialog.classList.add('large-code');
   mini=PyEditor.mount($('.b-scratch'),value,{name:'Edit Python code',position:codePosition,run:()=>dialog.querySelector('form').requestSubmit()});
   dialog.onclick=e=>{
     const t=e.target.closest('[data-act^="ed:"]');
     if(t){e.stopPropagation();mini.action(t.dataset.act.slice(3))}
   };
   dialog.onsubmit=e=>{
     e.preventDefault();
     try{apply(mini.value);hideModal()}catch(err){error(err.message)}
   };
   mini.focus()
 }
 function editPython(){
   codeDialog(source.text,value=>{
     const nodes=read(value);
     if(value!==source.text)updateDoc({nodes})
   },true)
 }
 function picker(to){
   panel('Insert instruction','<div class="b-choices">'+palette()+'</div>');
   dialog.onclick=e=>{const t=e.target.closest('[data-kind]');if(t)form(t.dataset.kind,to)}
 }
 function extraTools(n){
   if(!n)return '';
   return '<div class="b-modify">'+b('move','move','Move','quiet')+b('copy','copy','Duplicate','quiet')+b('remove','trash-2','Delete','quiet')+'</div>'
 }
 function enableTools(original){
   if(!original)return;
   $('.b-modify').onclick=e=>{
     const act=e.target.closest('[data-b]')?.dataset.b;if(!act)return;
     const id=original.id;
     if(act==='move'){hideModal();moving=id;banner();select(id,true);return}
     if(act==='remove'&&(original.yes?.length||original.no?.length)){
       panel('Delete this instruction?','<p>The instructions inside it will also be removed. You can undo this change.</p><div class="actions">'+btn('close','','Cancel','border')+b('confirm','','Delete instructions','btn b-remove')+'</div>');
       dialog.onclick=e=>{if(e.target.closest('[data-b=confirm]')&&change({type:'remove',id}))hideModal()};return
     }
     if(change({type:act,id}))hideModal()
   }
 }
 function form(k,to,original){
   const n=original?clone(original):Blocks.fresh(k),extra=extraTools(original);
   const saveNode=sample=>{
     Blocks.validate(n);
     if(!change({type:original?'update':'insert',id:original?.id,node:n,to,sample}))throw Error($('.b-error',dialog).textContent)
   };
   if(k==='code'){
     codeDialog(original?n.a:'',value=>{n.a=value.trimEnd();saveNode()},false,extra);
     enableTools(original);return
   }
   const f=(field,title,hint,val=n[field]||'')=>'<label class="b-field">'+title+'<input data-key="'+field+'" type="text" placeholder="'+esc(hint)+'" value="'+esc(val)+'" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="420"></label>';
   const menu=(field,title,options)=>'<label class="b-field">'+title+'<span><select data-key="'+field+'">'+options.map(([value,desc])=>'<option value="'+esc(value)+'"'+(value===n[field]?' selected':'')+'>'+esc(desc)+'</option>').join('')+'</select>'+icon('chevron-down',16)+'</span></label>';
   const ops=['=','+=','-=','*=','/=','//=','%=','**=','&=','|=','^=','>>=','<<=','@='].map(t=>[t,t]);
   let fields,note;
   if(k==='set'){
     note='Store a result in a variable. Use = to assign a value or += to add to the current value.';
     fields='<div class="b-equation">'+f('a','Variable','area')+menu('op','Operator',ops)+'</div>'+f('b','Value or formula','side ** 2')
   }
   if(k==='input'){
     note='Read the next line of Program input. Choose the kind of value Python should store.';
     fields=f('a','Variable','n')+menu('b','Data type',[['int','Integer (int)'],['float','Decimal (float)'],['str','Text (str)']])+
       (original||targetInfo()?.test?.stdin?'':f('sample','Test value for Program input','5','5'))
   }
   if(k==='print'){
     note='Type a variable, a calculation or quoted text. Pyflow adds print() for you.';
     fields=f('a','What should Python print?','"Area =", area')
   }
   if(k==='if'||k==='while'){
     note=k==='if'?'Use == to test equality. After placing the diamond, add instructions to the Yes or No path.':'While the condition is true, Python repeats the Yes path. Include an update that makes the loop stop.';
     fields=f('a','Condition',k==='if'?'x >= 0':'x < 10')
   }
   if(k==='for'){
     note='Repeat for each item in a sequence. For example, range(1, 6) gives 1 through 5.';
     fields=f('a','Loop variable','i')+f('b','Range or sequence','range(1, 6)',original?n.b:'range(1, 6)')
   }
   panel((original?'Edit ':'Add ')+kinds[k][0].toLowerCase(),'<p>'+note+'</p><form>'+fields+
     '<div class="b-pre-label">Python preview</div><pre class="b-preview"></pre><p class="b-error" role="alert"></p>'+extra+
     '<div class="actions">'+btn('close','','Cancel','border')+'<button class="btn primary">'+(original?'Save changes':'Add instruction')+'</button></div></form>');
   const preview=()=>{
     for(const el of $$('[data-key]',dialog))if(el.dataset.key!=='sample')n[el.dataset.key]=el.value.trim();
     const sample=clone(n);
     if(!sample.a&&k!=='print')sample.a=$('[data-key=a]',dialog).placeholder;
     if(!sample.b&&$('[data-key=b]',dialog))sample.b=$('[data-key=b]',dialog).placeholder;
     $('.b-preview').innerHTML=colour(generate([sample]).text);
     $('.b-error').textContent=''
   };
   dialog.oninput=preview;preview();enableTools(original);
   dialog.onsubmit=e=>{
     e.preventDefault();
     try{preview();saveNode($('[data-key=sample]',dialog)?.value);hideModal()}catch(err){error(err.message)}
   };
   $('[data-key=a]',dialog).focus()
 }
 function onClick(e){
   const el=e.target.closest('[data-b]');if(!el)return;
   const [act,value]=el.dataset.b.split(':'),i=Number(value);
   switch(act){
     case 'add':form(value,{parent:0,arm:'root',index:doc.nodes.length});break;
     case 'node':moving=0;banner();select(i,true);form(locate(doc.nodes,i).n.k,null,locate(doc.nodes,i).n);break;
     case 'slot':if(moving)change({type:'move',id:moving,to:plan.slots[i]});else picker(plan.slots[i]);break;
     case 'fit':{const v=$('.bviewport');zoom=Math.min((v.clientWidth-6)/plan.width,(v.clientHeight-10)/plan.height,1.25);size();v.scrollTop=0;v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;break}
     case 'less':case 'more':zoom=Math.max(.2,Math.min(2,zoom+(act==='less'?-.15:.15)));size();break;
     case 'cancelmove':moving=0;banner();break;
     case 'editpy':editPython();break;
     case 'transfer':transfer();break;
     case 'undo':undo();break;
     case 'redo':undo(true);break;
     case 'help':help();break;
     case 'new':nameForm(true);break;
     case 'rename':nameForm();break;
     case 'charts':showCharts();break;
     case 'examples':examples();break
   }
 }
 // Pointer capture keeps a drag intact across SVG shapes and scrolling areas.
 // The plus menu and the Move action use the very same insertion positions.
 function dropAt(e){
   let distance=42,target=null;
   const area=$('.bviewport').getBoundingClientRect();
   if(e.clientX<area.left||e.clientX>area.right||e.clientY<area.top||e.clientY>area.bottom)return null;
   for(let el of $$('[data-slot]')){
     const box=el.getBoundingClientRect();
     if(box.bottom<area.top||box.top>area.bottom||box.right<area.left||box.left>area.right)continue;
     const d=Math.hypot(e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2);
     if(d<distance){distance=d;target=el}
   }
   return target
 }
 function dragEvents(root){
   let start,ghost,suppress=false;
   root.addEventListener('click',e=>{
     if(suppress&&e.detail){e.stopImmediatePropagation();e.preventDefault();suppress=false}
   },true);
   const end=()=>{
     ghost?.remove();start=ghost=drag=null;root.classList.remove('b-drag');
     $('.b-slot.drop')?.classList.remove('drop')
   };
   root.onpointerdown=e=>{
     const el=e.target.closest('[data-kind],[data-node]');
     if(!el||!e.isPrimary||e.button!==0)return;
     end();suppress=false;
     start={el,id:e.pointerId,x:e.clientX,y:e.clientY};
     el.setPointerCapture(e.pointerId)
   };
   function track(e){
     if(!start||e.pointerId!==start.id)return;
     if(!drag){
       if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<6)return;
       const el=start.el;
       drag=el.dataset.kind?{kind:el.dataset.kind}:{id:+el.dataset.node};
       ghost=document.createElement('div');ghost.className='b-ghost';
       ghost.textContent=drag.kind?kinds[drag.kind][0]:Blocks.label(locate(doc.nodes,drag.id).n);
       root.append(ghost);root.classList.add('b-drag')
     }
     e.preventDefault();
     ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
     const slot=dropAt(e);
     $('.b-slot.drop')?.classList.remove('drop');slot?.classList.add('drop');
     const v=$('.bviewport'),bounds=v.getBoundingClientRect();
     if(e.clientX>bounds.left&&e.clientX<bounds.right&&e.clientY>bounds.top&&e.clientY<bounds.bottom){
       if(e.clientY<bounds.top+30)v.scrollTop-=10;
       if(e.clientY>bounds.bottom-30)v.scrollTop+=10;
       if(e.clientX<bounds.left+25)v.scrollLeft-=10;
       if(e.clientX>bounds.right-25)v.scrollLeft+=10
     }
   }
   root.onpointermove=track;
   root.onpointerup=e=>{
     if(!start||e.pointerId!==start.id)return;
     if(!drag)track(e);
     if(!drag){end();return}
     suppress=true;setTimeout(()=>suppress=false,260);
     const {kind,id}=drag,slot=dropAt(e);
     end();if(!slot){notify('Drop onto a + between instructions.');return}
     const to=plan.slots[+slot.dataset.slot];
     if(kind)form(kind,to);else change({type:'move',id,to})
   };
   root.onpointercancel=end;
   root.addEventListener('lostpointercapture',end)
 }
 function keysOnChart(e){
   if(dialog.open||e.target.closest('textarea,input,[contenteditable=true]'))return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(e.shiftKey)}
   if(e.key==='Escape'&&moving){moving=0;banner()}
 }
 function mount(){
   restore();if(!doc)newChart(...Blocks.examples[0]);
   const root=$('#buildpage');
   root.onclick=onClick;dragEvents(root);
   codeView=PyEditor.mount($('.b-code'),'',{readonly:true,name:'Generated Python code',clickLine:follow,run:()=>run()});
   $('#input').oninput=e=>{doc.input=e.target.value;persist();resetOutput()};
   active=true;paint(true);
   root.onpointerover=e=>{
     const el=e.target.closest('[data-node]');
     if(el&&!drag&&!moving&&!dialog.open&&!traceStates.length&&e.pointerType==='mouse'&&+el.dataset.node!==focus)select(+el.dataset.node)
   };
   let prev=$('.bviewport').clientWidth;
   resize=new ResizeObserver(()=>{
     const w=$('.bviewport')?.clientWidth;
     if(w&&w!==prev){prev=w;size(true)}
   });
   resize.observe($('.bviewport'));document.addEventListener('keydown',keysOnChart)
 }
 function unmount(){
   active=false;resize?.disconnect();clearModal();drag=null;
   document.removeEventListener('keydown',keysOnChart)
 }
 return {page,mount,unmount,openExample,follow,clearModal,practice,init:()=>targetInfo()?.test?.init}
})();

