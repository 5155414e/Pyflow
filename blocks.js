'use strict';
// A flowchart is an ordered tree. Each control structure owns its suites.
// Moving a decision or loop also moves its children.
const Blocks=(()=>{
 const kinds={
  set:['Process','Set a value','process','equal'],
  input:['Input','Read a value','input','text-cursor-input'],
  print:['Output','Print a result','output','text-quote'],
  if:['Decision','Choose Yes or No','decision','git-branch'],
  for:['For loop','For each item','decision','repeat'],
  while:['While loop','While true','decision','repeat-2'],
  code:['Python block','Custom code','process','code-xml']
 };
 const examples=[["Even or odd","8","n = int(input())\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")"],
  ["Area of a circle","3","import math\nr = float(input())\narea = math.pi * r ** 2\nprint(round(area, 2))"],
  ["Sum of squares","","total = 0\nfor i in range(1, 6):\n    total += i ** 2\nprint(total)"],
  ["Factorial","5","n = int(input())\nanswer = 1\nwhile n > 1:\n    answer *= n\n    n -= 1\nprint(answer)"],
  ["Even squares","","for i in range(1, 7):\n    if i % 2 == 0:\n        print(i ** 2)"],
  ["Quadratic roots","","a, b, c = 1, -5, 6\nd = b ** 2 - 4 * a * c\nif d < 0:\n    print(\"No real roots\")\nelif d == 0:\n    print(-b / (2 * a))\nelse:\n    print((-b - d ** 0.5) / (2 * a))\n    print((-b + d ** 0.5) / (2 * a))"],
  ["Robot obstacle check","","for distance in [8, 12, 4]:\n    if distance < 10:\n        print(\"Stop\")\n    else:\n        print(\"Move\")"]];
 let serial=0;
 const fresh=(k,a='',b='',op='=')=>({id:++serial,k,a,b,op,...(['if','for','while'].includes(k)?{yes:[]}:{}),...(k==='if'?{no:[]}:{})});
 const clone=obj=>JSON.parse(JSON.stringify(obj));
 function walk(list,fn,depth=0){
   for(let [index,n] of list.entries()){
     fn(n,list,index,depth);
     if(n.yes)walk(n.yes,fn,depth+1);
     if(n.no)walk(n.no,fn,depth+1)
   }
 }
 function check(list){
   const ids=new Set();
   walk(list,(n,_,i,d)=>{
     if(!Object.hasOwn(kinds,n.k)||!Number.isSafeInteger(n.id)||n.id<1||ids.has(n.id)||typeof n.a!=='string'||typeof n.b!=='string'||d>10||ids.size>=150)throw Error('Use at most 150 instructions and 10 levels of nesting.');
     serial=Math.max(serial,n.id);ids.add(n.id)
   })
 }
 function locate(list,id){
   let spot;
   walk(list,(n,items,index)=>{if(n.id===id)spot={n,items,index}});
   return spot
 }
 function change(list,action){
   const next=clone(list),{id,type,node,to}=action;
   const found=id?locate(next,id):null;
   if(id&&!found)throw Error('Select a different instruction.');
   const target=to?.parent?locate(next,to.parent)?.n[to.arm]:next;
   if(to&&(!target||to.index<0||to.index>target.length))throw Error('Choose an insertion point on the chart.');
   if(type==='insert')target.splice(to.index,0,clone(node));
   if(type==='update')found.items[found.index]=clone(node);
   if(type==='remove')found.items.splice(found.index,1);
   if(type==='copy'){
     const copy=clone(found.n);walk([copy],n=>n.id=++serial);
     found.items.splice(found.index+1,0,copy)
   }
   if(type==='move'){
     if(to.parent&&locate([found.n],to.parent))throw Error('An instruction cannot go inside itself. Choose another +.');
     const index=to.index-Number(found.items===target&&found.index<to.index);
     found.items.splice(found.index,1);target.splice(index,0,found.n)
   }
   check(next);return next
 }
 function statement(n){
   const {k,a,b,op}=n;
   switch(k){
     case 'input':return a+' = '+(b==='str'?'input()':b+'(input())');
     case 'print':return 'print('+a+')';
     case 'set':return a+' '+op+' '+b;
     case 'if':case 'while':return k+' '+a+':';
     case 'for':return 'for '+a+' in '+b+':';
     default:return a;
   }
 }
 function label(n){
   const {k,a,b}=n;
   if(k==='input')return 'Read '+a+' ('+({int:'integer',float:'decimal',str:'text'}[b])+')';
   if(k==='print')return 'Print '+(a||'blank line');
   if(k==='if'||k==='while')return a+'?';
   if(k==='for')return 'Next '+a+' in '+b+'?';
   if(k==='code'){
     const lines=a.split('\n');
     const first=lines.find(x=>!x.trim().startsWith('#'))||lines[0];
     return first+(lines.length>1?' …':'')
   }
   return statement(n)
 }
 function shape(n){
   if(n.k==='code'&&/^[A-Za-z_]\w*(?:\.\w+)*\s*\(.*\)$/.test(n.a))return 'call';
   return kinds[n.k][2]
 }
 function generate(nodes){
   const lines=[],owners=[];
   const put=(str,d,n)=>{for(let line of str.split('\n')){lines.push(line?'    '.repeat(d)+line:'');owners.push(n.id)}};
   function suite(nodes,d,owner){
     for(let n of nodes){
       put(statement(n),d,n);
       if(n.yes)suite(n.yes,d+1,n);
       if(n.no?.length){put('else:',d,n);suite(n.no,d+1,n)}
     }
     if(d&&nodes.every(n=>n.k==='code'&&n.a.split('\n').every(s=>/^\s*(#|$)/.test(s))))put('pass',d,owner)
   }
   suite(nodes,0,null);return {text:lines.join('\n'),owners}
 }
 function tryParse(src){
   const tree=PyEditor.parse(src);
   let pos=null;
   tree.iterate({enter:n=>{if(n.type.isError&&pos===null)pos=n.from}});
   if(pos!==null)throw Error('Check the Python syntax near line '+src.slice(0,pos).split('\n').length+'. Look at the quotes, brackets and indentation.');
   return tree.topNode
 }
 function validate(n){
   if(n.k!=='print'&&!n.a.trim())throw Error('Fill in the instruction first.');
   if(n.k==='code'){tryParse(n.a);return}
   if(['input','for','set'].includes(n.k)){
     if(!n.b.trim())throw Error('Add the value or sequence to use.');
     if(n.k==='input'&&!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(n.a))throw Error('Use a variable name such as x or side_length.');
     if(!/^[\p{L}_(\[]/u.test(n.a)||/^(if|else|while|for|return|class|def|True|False|None|in|import|break|and|not|pass|continue|or|as|try|with|yield|from|del|is|lambda|assert|except|raise|finally|global|nonlocal|async|await|elif)$/u.test(n.a))throw Error('Use a valid Python target such as x or total.');
   }
   if((n.k==='if'||n.k==='while')&&/^[\w.]+\s*=(?!=)/.test(n.a))throw Error('Use == to compare values. A single = assigns a value.');
   if(n.k==='print'&&/^print\s*\(.*\)$/.test(n.a))throw Error('Type only what goes inside print( ). Pyflow adds the function for you.');
   const node=tryParse(statement(n)+(n.yes?'\n    pass':''));
   if(node.firstChild?.nextSibling)throw Error('Use one instruction here. Choose Python block for several lines.');
   if(['set','input'].includes(n.k)&&!['AssignStatement','UpdateStatement'].includes(node.firstChild?.name))throw Error('Enter a name and a value.');
 }
 // Keep advanced constructs together so a definition, loop with break or
 // exception handler moves as a unit. Nested elif is equivalent to else + if.
 function read(code){
   code=code.replace(/\r\n?/g,'\n').trimEnd();
   if(!code)return [];
   const root=tryParse(code);
   const src=n=>code.slice(n.from,n.to).trimEnd();
   const dedent=n=>{
      const width=code.slice(code.lastIndexOf('\n',n.from-1)+1,n.from).match(/^\s*/)[0].length;
      return src(n).split('\n').map((s,i)=>i&&s.startsWith(' '.repeat(width))?s.slice(width):s).join('\n')
   };
   const raw=n=>fresh('code',dedent(n));
   function part(n){
     const text=src(n);
     if(n.name==='IfStatement'){
       const all=n.getChildren('Body');
       let first,prev;
       for(let b of all){
         const prevKey=b.prevSibling;
         if(prevKey?.name==='else'){prev.no=seq(b);break}
         const key=prevKey?.prevSibling;
         if(!['if','elif'].includes(key?.name))return raw(n);
         const cond=code.slice(key.to,b.from).trim();
         if(cond.includes('\n'))return raw(n);
         const test=fresh('if',cond);test.yes=seq(b);
         if(!first)first=test;else prev.no.push(test);
         prev=test
       }
       return first||raw(n)
     }
     if(n.name==='WhileStatement'||n.name==='ForStatement'){
       if(n.getChild('else')||n.getChild('async')||/\b(break|continue)\b/.test(text))return raw(n);
       const b=n.getChild('Body'),head=code.slice(n.firstChild.to,b.from).trim();
       if(head.includes('\n'))return raw(n);
       const idx=n.getChild('in');
       const loop=idx?fresh('for',code.slice(n.firstChild.to,idx.from).trim(),code.slice(idx.to,b.from).trim()):fresh('while',head);
       loop.yes=seq(b);return loop
     }
     if(text.includes('\n'))return raw(n);
     if(n.name==='ExpressionStatement'&&n.firstChild?.name==='CallExpression'&&/^print\s*\(/.test(text)&&text.endsWith(')'))return fresh('print',text.slice(text.indexOf('(')+1,-1));
     if(n.name==='AssignStatement'||n.name==='UpdateStatement'){
       const tok=n.getChild('AssignOp')||n.getChild('UpdateOp');
       if(!tok||n.getChildren('AssignOp').length>1||n.getChild(':'))return raw(n);
       const a=code.slice(n.from,tok.from).trim(),b=code.slice(tok.to,n.to).trim();
       const val=b.match(/^(?:(int|float)\(input\(\)\)|input\(\))$/);
       if(val&&src(tok)==='=')return fresh('input',a,val[1]||'str');
       return fresh('set',a,b,src(tok))
     }
     return raw(n)
   }
   function seq(parent){
     const list=[];
     for(let c=parent.firstChild;c;c=c.nextSibling){
       if(c.name===':')continue;
       if(c.name==='Comment'&&c.nextSibling&&c.nextSibling.name!=='Comment'){
         const block=raw(c.nextSibling);block.a=src(c)+'\n'+block.a;
         list.push(block);c=c.nextSibling
       }else list.push(part(c))
     }
     return list
   }
   const result=code.includes('"""')||code.includes("'''")?[fresh('code',code)]:seq(root);
   check(result);return result
 }
 return {examples,kinds,fresh,walk,check,locate,change,statement,label,shape,generate,read,validate,clone}
})();


// First measure both sides of each branch, then fit the connectors around
// them. Slots are positions in the same lists used by the Python generator.
function planDiagram(list){
 const gap=50;
 const node=(n,inBranch)=>{
   const type=Blocks.shape(n),label=Blocks.label(n),branch=type==='decision';
   let max=branch?17:inBranch?19:26;
   let words=[],row='';
   for(let w of label.split(/\s+/)){
     if(w.length>max){if(row){words.push(row);row=''}while(w.length>max){words.push(w.slice(0,max));w=w.slice(max)}}
     if(row.length+w.length+1>max&&row){words.push(row);row=''}
     row+=(row?' ':'')+w
   }
   if(row)words.push(row);
   const limit=branch?2:3;
   if(words.length>limit){words=words.slice(0,limit);words[limit-1]=words[limit-1].slice(0,max-1)+'…'}
   const chars=Math.max(...words.map(s=>s.length),1);
   const extra=['output','input'].includes(type)?62:44;
   const w=2*Math.ceil(Math.max(branch?164:inBranch?142:188,branch?(words.length>1?1.75:1.36)*(chars*8+13):chars*8.1+extra)/2);
   const h=branch?(words.length>1?110:84):Math.max(46,words.length*20+20);
   return {n,type,label,words,w,h}
 };
 function measure(list,inBranch=false){
   const parts=list.map(n=>{
     const head=node(n,inBranch);
     const p={head,h:head.h,l:head.w/2,r:head.w/2};
     if(n.k==='if'){
        p.left=measure(n.yes,true);p.right=measure(n.no,true);
        p.dxL=Math.max(p.l+40,p.left.r+14);
        p.dxR=Math.max(p.r+40,p.right.l+14);
        p.l=p.dxL+p.left.l;p.r=p.dxR+p.right.r;
        p.h+=Math.max(p.left.h,p.right.h,76)-12
     }else if(n.yes){
        p.body=measure(n.yes,inBranch);
        p.l=Math.max(p.l,p.body.l)+36;
        p.r=Math.max(p.r+54,p.body.r+34);
        p.h+=p.body.h+58
     }
     return p
   });
   return {l:Math.max(30,...parts.map(p=>p.l)),r:Math.max(30,...parts.map(p=>p.r)),h:parts.reduce((sum,p)=>sum+gap+p.h,gap),parts}
 }
 const shapes=[],wires=[],slots=[],joins=[],labels=[];
 const wire=(...pts)=>wires.push(pts);
 const dot=(x,y)=>joins.push([x,y]);
 const slot=(x,y,parent,arm,index)=>slots.push({x,y,parent,arm,index});
 const label=(x,y,text)=>labels.push({x,y,text});
 function seq(plan,x,y,parent,arm,finish){
    let index=0;
    for(let p of plan.parts){
      slot(x,y+gap/2,parent,arm,index++);
      wire([x,y],[x,y+gap]);
      y+=gap;
      const end=y+p.h,node=p.head.n,loop=!!p.body,top=y+(loop?26:0);
      const {w,h}=p.head,cy=top+h/2;
      shapes.push({...p.head,x,y:cy});
      if(p.left){
        dot(x,end);
        for(let sign of [-1,1]){
          const xx=x+(sign===-1?-p.dxL:p.dxR);
          const branch=sign===-1?p.left:p.right;
          wire([x+sign*w/2,cy],[xx,cy],[xx,top+h-12]);
          label(xx,cy-14,sign===-1?'Yes':'No');
          const exit=seq(branch,xx,top+h-12,node.id,sign===-1?'yes':'no',end);
          wire([xx,exit],[xx,end],[x,end]);
        }
      }
      if(loop){
        const back=x-p.l,away=x+p.r,turn=end-32;
        dot(x,y);wire([x,y],[x,top]);
        label(x+34,top+h+21,'Yes');label(away-17,cy-14,'No');
        const exit=seq(p.body,x,top+h,node.id,'yes',turn);
        wire([x,exit],[x,turn],[back,turn],[back,y],[x,y]);
        wire([x+w/2,cy],[away,cy],[away,end],[x,end]);dot(x,end)
      }
      y=end
    }
    slot(x,y+(!index&&finish?Math.min((finish-y)/2,42):gap/2),parent,arm,index);
    return y
 }
 const layout=measure(list),x=Math.max(58,layout.l)+20;
 const width=x+Math.max(58,layout.r)+20;
 const start=16,after=start+38;
 shapes.push({x,y:start+19,w:114,h:38,label:'Start',type:'terminal',words:['Start']});
 const last=seq(layout,x,after,0,'root'),bottom=last+gap;
 wire([x,last],[x,bottom]);
 shapes.push({x,y:bottom+19,w:114,h:38,label:'End',type:'terminal',words:['End']});
 return {width,height:bottom+54,shapes,wires,joins,labels,slots}
}
