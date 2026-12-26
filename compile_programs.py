from pathlib import Path
import sys,io,ast,contextlib,json,asyncio
lessons=[r for m in json.loads(Path("course.js").read_text().split('=',1)[1][:-1]) for r in m['items']]
rows=iter(Path('programs.txt').read_text().splitlines())
featureMap={
 1:'y old a,b',6:'input',9:'If',10:'If',11:'For',12:'While',13:'Break Continue Break',14:'Match',
 15:'- - For/While',20:'ListComp',21:'zip enumerate -',22:'deque',23:'FunctionDef',24:'FunctionDef',25:'FunctionDef FunctionDef Nonlocal',26:'- - FunctionDef',27:'- - -',28:'find_spec',29:'open',30:'DictReader',31:'loads loads loads,dumps',33:'Try',34:'Assert,FunctionDef',35:'__name__,main',36:'FunctionDef',37:'typed typed,Raise typed,Raise',38:'ArgumentParser',39:'Logger/getLogger',40:'TestCase',
 41:'ClassDef',42:'ClassDef',43:'subclass,super',44:'dataclass',45:'__add__ __sub__ __matmul__',46:'For/While',47:'- - While/For',48:'FunctionDef',49:'- While/For While/For',52:'next',53:'Yield/YieldFrom',54:'FunctionDef FunctionDef Nonlocal',55:'decorated',56:'localcontext',57:'property',58:'type TypeDummy TypeDummy',59:'Await Await,gather Await,gather',60:'parse',61:'get_instructions',63:'cache/lru_cache cache/lru_cache lru_cache'
}
def features(index,tier):
    rules=featureMap.get(index,'-').split()
    rule=rules[tier] if len(rules)>1 else rules[0]
    return [[name,'Use '+help_for.get(name,name.replace('/',' or '))+' in your program.'] for name in rule.replace('TypeDummy','ClassDef').split(',') if name!='-']
help_for={'FunctionDef':'a function definition','If':'an if statement','Assert':'an assert statement','ClassDef':'a class definition','typed':'a function with a return type hint','For/While':'a loop','While/For':'a loop','decorated':'a function with a decorator','subclass':'a subclass','ListComp':'a list comprehension','Yield/YieldFrom':'yield','Try':'a try block','Nonlocal':'nonlocal','Match':'match','Await':'await','For':'a for loop','While':'a while loop','Break':'break','Continue':'continue','Raise':'raise'}

result={}
def run(code,init,stdin):
    gl={'__name__':'__main__'}
    exec(init,gl)
    sys.stdin=io.StringIO(stdin)
    f=io.StringIO()
    with contextlib.redirect_stdout(f):
        job=eval(compile(code,'challenge.py','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT),gl)
        if job:asyncio.run(job)
    return f.getvalue().strip()
for i,l in enumerate(lessons,1):
    head,tests=next(rows).split('|')
    num,names=head[1:].split()
    assert int(num)==i
    problems=[]
    for j in range(3):
        title,task,hint,source,*extra=next(rows).replace('\\n','\n').split('|')
        cases=[]
        for raw in tests.split(';'):
            start,stdin=(names+' = '+raw,'') if names!='stdin' else ('',ast.literal_eval(raw)+'\n')
            expected=run(source,start,stdin)
            cases.append(dict(init=start,stdin=stdin,expected=expected))
        assert len({c['expected'] for c in cases})>1,(num,title)
        prog=dict(features=features(i,j),strict=i in (5,56) or (i==6 and j==2),title=title,task=task,hint=hint,solution=source,cases=cases,starter=extra[0] if extra else '# Write your program here\n')
        problems.append(prog)
    result[l['slug']]=problems
assert len(result)==90
Path('programs.js').write_text('const programs='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';')
print(len(result)*3,'programs,',sum(len(p['cases']) for ps in result.values() for p in ps),'checks')

