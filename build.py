import ast,asyncio,io,contextlib,json,re,sys
from pathlib import Path
def run(code,stdin):
    sys.stdin=io.StringIO(stdin+'\n')
    output=io.StringIO()
    with contextlib.redirect_stdout(output):
        task=eval(compile(code,'lesson.py','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT),{'__name__':'__main__'})
        if task: asyncio.run(task)
    return output.getvalue().strip()
source=iter(Path("course.txt").read_text().splitlines())
course=[]
def take(n):
    a=next(source).split('|')
    assert len(a)==n,a
    return a
def decode(s):return s.replace('\\n','\n')
for line in source:
    if not line:continue
    if line.startswith('#'):
        section,icon,level,refs=line[1:].split('|')
        course.append(dict(name=section,icon=icon,level=level,items=[]))
        continue
    assert line.startswith('@'),line
    title,links,kind=(line[1:]+'||').split('|')[:3]
    intro,why=next(source),next(source)
    steps=[take(3) for i in range(3)]
    code=decode(next(source))
    mistakes=[take(2) for i in range(3)]
    quiz=take(5)
    task,orig,rep,hint=take(4)
    orig,rep=decode(orig),decode(rep)
    assert code.count(orig)==1,(title,orig)
    solution=code.replace(orig,rep)
    stdin='6' if 'input()' in code else ''
    output,goal=run(code,stdin),run(solution,stdin)
    if output==goal:print("Same",title,output)
    item=dict(title=title,slug=re.sub('[^a-z0-9]+','-',title.lower()).strip('-'),refs=(links or refs).split(),kind=kind,desc=intro,why=why,steps=steps,code=code,stdin=stdin,mistakes=mistakes,quiz=quiz,task=task,hint=hint,solution=solution,output=output,goal=goal)
    course[-1]['items'].append(item)
print(len(course),sum(len(m['items']) for m in course))
Path('course.js').write_text('const course='+json.dumps(course,ensure_ascii=False,indent=1)+';')

