import { EditorState, Prec, StateEffect, StateField } from '@codemirror/state'
import { EditorView, Decoration, ViewPlugin, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, highlightSpecialChars } from '@codemirror/view'
import { history, historyKeymap, defaultKeymap, indentMore, indentLess, undo, redo, toggleComment } from '@codemirror/commands'
import { indentUnit, bracketMatching, indentOnInput, HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap } from '@codemirror/autocomplete'
import { python } from '@codemirror/lang-python'
import { highlightTree, tags as t } from '@lezer/highlight'
import { parser } from '@lezer/python'

// Use the very same Python syntax tree and token classes in static and editable examples.
const style=HighlightStyle.define([
  {tag:[t.variableName,t.propertyName],class:'tok-name'},
  {tag:[t.operator,t.modifier],class:'tok-op'},
  {tag:[t.keyword,t.operatorKeyword],class:'tok-keyword'},
  {tag:[t.string,t.special(t.string)],class:'tok-string'},
  {tag:[t.comment],class:'tok-comment'},
  {tag:[t.bool,t.null,t.number,t.escape],class:'tok-num'},
  {tag:[t.function(t.variableName),t.function(t.propertyName),t.className,t.function(t.definition(t.variableName)),t.meta],class:'tok-func'},
  {tag:[t.bracket],class:'tok-bracket'}
])
const parse=src=>parser.parse(src)
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function paint(text){
  let html='',end=0
  highlightTree(parse(text),style,(from,to,cls)=>{
    html+=escape(text.slice(end,from))+'<span class="'+cls+'">'+escape(text.slice(from,to))+'</span>'
    end=to
  })
  return (html+escape(text.slice(end))).replace(/^((?:    )+)/gm,'<span class="py-leading">$1</span>')
}
function guides(view){
  let marks=[]
  for(let {from,to} of view.visibleRanges){
    for(let pos=from;pos<=to;){
      let line=view.state.doc.lineAt(pos), n=line.text.match(/^(?:    )*/)[0].length
      if(n)marks.push(Decoration.mark({class:'py-leading'}).range(line.from,line.from+n))
      pos=line.to+1
    }
  }
  return Decoration.set(marks,true)
}
const guidePlugin=ViewPlugin.fromClass(class{
  constructor(v){this.marks=guides(v)}
  update(e){if(e.docChanged||e.viewportChanged)this.marks=guides(e.view)}
},{decorations:v=>v.marks})
const markLines=StateEffect.define()
const markers=StateField.define({
  create:()=>Decoration.none,
  update(value,tr){
    if(tr.docChanged)value=Decoration.none
    for(let effect of tr.effects)if(effect.is(markLines)){
      value=Decoration.set(effect.value.filter(n=>n>0&&n<=tr.state.doc.lines)
       .map(n=>Decoration.line({class:'py-linked'}).range(tr.state.doc.line(n).from)),true)
    }
    return value
  },provide:f=>EditorView.decorations.from(f)
})
function mount(host,value,opts={}){
  const readonly=!!opts.readonly
  let silent=false
  const position=v=>{
    const pos=v.state.selection.main.head,line=v.state.doc.lineAt(pos)
    opts.position?.(line.number,pos-line.from+1)
  }
  const extensions=[python(),lineNumbers(),drawSelection(),highlightSpecialChars(),syntaxHighlighting(style),
    EditorState.tabSize.of(4),indentUnit.of('    '),guidePlugin,markers,
    EditorState.readOnly.of(readonly),EditorView.editable.of(!readonly),
    EditorView.contentAttributes.of({'aria-label':opts.name||'Python code',autocorrect:'off',autocapitalize:'off',spellcheck:'false',...(readonly?{tabindex:'0','aria-readonly':'true'}:{})}),
    EditorView.theme({'&':{height:'100%'},'.cm-scroller':{fontFamily:'var(--mono)'},'.cm-content':{caretColor:'white'}},{dark:true}),
    EditorView.updateListener.of(update=>{
      if(!silent&&update.docChanged)opts.change?.(update.state.doc.toString())
      if(update.docChanged||update.selectionSet)position(update.view)
    }),
    EditorView.domEventHandlers({click(e,v){
      if(opts.clickLine){const pos=v.posAtCoords({x:e.clientX,y:e.clientY});if(pos!=null)opts.clickLine(v.state.doc.lineAt(pos).number)}
    }}),
    Prec.highest(keymap.of([{key:'Mod-Enter',run:()=>{opts.run?.();return true}}]))
  ]
  if(!readonly)extensions.push(history(),bracketMatching(),closeBrackets(),indentOnInput(),highlightActiveLine(),highlightActiveLineGutter(),
    autocompletion({activateOnTyping:true,maxRenderedOptions:12,icons:true,activateOnTypingDelay:250}),
    keymap.of([...closeBracketsKeymap,...completionKeymap,
      {key:'Tab',run:indentMore,shift:indentLess},{key:'Mod-[',run:indentLess},{key:'Mod-]',run:indentMore},
      ...defaultKeymap,...historyKeymap]))
  const view=new EditorView({parent:host,doc:value,extensions})
  position(view)
  return {
    get value(){return view.state.doc.toString()},
    set(text){
      if(text===view.state.doc.toString())return
      silent=true
      try{view.dispatch({changes:{from:0,to:view.state.doc.length,insert:text},selection:{anchor:0}})}
      finally{silent=false}
    },
    mark(lines=[],reveal=false){
      const effects=[markLines.of(lines)]
      if(reveal&&lines.length&&lines[0]<=view.state.doc.lines)effects.push(EditorView.scrollIntoView(view.state.doc.line(lines[0]).from,{y:'nearest'}))
      view.dispatch({effects})
    },
    action(name){if(!readonly){view.focus();({indent:indentMore,outdent:indentLess,undo,redo,comment:toggleComment})[name]?.(view)}},
    focus(){view.focus()},destroy(){view.destroy()}
  }
}
globalThis.PyEditor={mount,paint,parse}
