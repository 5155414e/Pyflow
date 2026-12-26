importScripts("runtime/pyodide.js");
let python;
const driver = `
import io, sys, traceback, json, contextlib, ast, math, inspect
class Limited(io.StringIO):
    def write(self, s):
        if self.tell()+len(s)>24000:
            raise RuntimeError("Too much output. Try printing fewer values.")
        return super().write(s)
def same(actual, expected):
    if type(expected) in (int,float):
        return type(actual) in (int,float) and math.isclose(actual, expected, abs_tol=1e-7)
    if type(expected) is list:
        return type(actual) is list and len(actual)==len(expected) and all(same(a,b) for a,b in zip(actual,expected))
    return expected==actual
def simple(v):
    if type(v) in (float,int,bool,str,type(None),complex):
        return repr(v[:60])[:75] if isinstance(v,str) else repr(v)[:75]
    if type(v) in (list,dict,set,tuple):
        import reprlib
        return reprlib.repr(v)[:75]
    if isinstance(v,type) or callable(v) or inspect.ismodule(v):
        return None
    return "<"+type(v).__name__+">"
async def launch(payload):
    req=json.loads(payload)
    old=sys.stdin
    sys.stdin=io.StringIO(req['stdin'])
    out=Limited()
    gl={'__name__':'__main__'}
    if req.get('init'): exec(req['init'],gl)
    report=[]
    states=[]
    def recorder(frame,event,arg):
        if frame.f_code.co_filename!='example.py':
            return None
        if event in ('line','return','exception') and len(states)<121:
            try:
                values={}
                scope=frame.f_globals if frame.f_code.co_name=='<module>' else frame.f_locals
                for key,value in scope.items():
                    if not key.startswith(('_','.')):
                        display=simple(value)
                        if display is not None:
                            values[key]=display
                        if len(values)>=14:
                            break
                if event=='return' and arg is not None:
                    values['return']=simple(arg)
                states.append([frame.f_lineno,frame.f_code.co_name,event,values])
            except Exception:
                pass
        return recorder
    before=sys.gettrace()
    error=''
    try:
        with contextlib.redirect_stdout(out),contextlib.redirect_stderr(out):
            cmd=compile(req['code'],'example.py','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            if req.get("trace"):
                sys.settrace(recorder)
            result=eval(cmd,gl)
            if inspect.isawaitable(result):
                await result
            sys.settrace(before)
            for expr, target in req['tests']:
                try:
                    actual=eval(expr,gl)
                    report.append([same(actual,target),expr,repr(target),repr(actual)[:400]])
                except Exception as exc:
                    report.append([False,expr,repr(target),f"{type(exc).__name__}: {exc}"[:400]])
    except BaseException as e:
        stack=traceback.extract_tb(e.__traceback__)
        trace=[f"Line {s.lineno} in {s.name}" for s in stack if s.filename=="example.py"]
        error="\\n".join(trace[-4:]+[''.join(traceback.format_exception_only(type(e),e)).strip()])[:2000]
    finally:
        sys.settrace(before)
        sys.stdin=old
    return json.dumps([out.getvalue().rstrip(), error, report, states])
def compare_text(actual,expected,strict):
    a=actual.strip()
    b=expected.strip()
    if a==b: return True
    if strict or not a or not b: return False
    def equal(x,y):
        if type(y) in (int,float): return same(x,y)
        if type(x)!=type(y): return False
        if type(y) in (list,tuple): return len(x)==len(y) and all(equal(t,u) for t,u in zip(x,y))
        if type(y) is dict: return x.keys()==y.keys() and all(equal(x[k],y[k]) for k in x)
        return x==y
    if len(a.splitlines())!=len(b.splitlines()): return False
    for s,t in zip(a.splitlines(),b.splitlines()):
        if s==t: continue
        try:
            if equal(ast.literal_eval(s),ast.literal_eval(t)): continue
        except Exception: pass
        left,right=s.split(),t.split()
        if len(left)!=len(right): return False
        for u,v in zip(left,right):
            if u==v: continue
            try:
                if math.isclose(float(u),float(v),rel_tol=1e-7,abs_tol=1e-8): continue
            except ValueError: pass
            return False
    return True
def check_features(code,features):
    nodes=list(ast.walk(ast.parse(code)))
    tags={type(n).__name__ for n in nodes}
    for n in nodes:
        if isinstance(n,ast.Name): tags.add(n.id)
        if isinstance(n,ast.Attribute): tags.add(n.attr)
        if isinstance(n,ast.FunctionDef):
            tags.add(n.name)
            if n.returns: tags.add('typed')
            if n.decorator_list: tags.add('decorated')
        if isinstance(n,ast.ClassDef) and n.bases: tags.add('subclass')
    for feature,helptext in features:
        if not any(t in tags for t in feature.split('/')): return helptext
    return ''
async def assess(payload):
    req=json.loads(payload)
    if not req.get('cases'):
        return await launch(payload)
    rows=[]
    for i,test in enumerate(req['cases']):
        one=dict(req,init=test['init'],stdin=test['stdin'],trace=False)
        result=json.loads(await launch(json.dumps(one)))
        actual,error=result[:2]
        if i==req.get('selected',0):
            first=result
        ok=not error and compare_text(actual,test['expected'],req.get('strict',False))
        rows.append([ok,test['init'] or test['stdin'].strip(),test['expected'],error or actual[:400]])
    reason=check_features(req['code'],req.get('features',[])) if all(r[0] for r in rows) else ''
    if reason: rows.append([False,"Method",reason,""])
    first[2]=rows
    return json.dumps(first)
await assess(_request)

`;
self.onmessage=async e=>{
  try{
    python ||= await loadPyodide({indexURL:new URL("runtime/",self.location).href});
    self.postMessage({ready:true});
    const globals=python.toPy({_request:JSON.stringify(e.data)});
    try{
      const [output,error,report,states]=JSON.parse(await python.runPythonAsync(driver,{globals}));
      self.postMessage({output,error,report,states});
    }finally{globals.destroy()}
  }catch(err){self.postMessage({error:String(err).slice(-1200),failed:true})}
};
