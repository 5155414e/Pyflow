import re,json
from pathlib import Path
dist=Path('.')
art=(dist/'cube.svg').read_text()
course=json.loads((dist/'course.js').read_text().split('=',1)[1][:-1])
icons=json.loads((dist/'icons.js').read_text().split('=',1)[1][:-1])
for m in course[1:]:
    name=m['icon']
    icon=icons[name].replace('currentColor','#6141d7')
    tile='<g transform="translate(-22 13) scale(1.8)" stroke-linejoin="round" stroke-linecap="round" stroke="#6141d7" stroke-width="2">'+icon+'</g>'
    label='<g transform="matrix(1 .49 0 1 151 111) scale(1.25)" stroke-linejoin="round" stroke-linecap="round" stroke="#5734ce" stroke-width="2.8">'+icons['code']+'</g>'
    new=re.sub(r'<path d="M12 17H.*?/>',tile,art)
    new=re.sub(r'<g transform="matrix.*?</g>',label,new)
    (dist/f"cube-{name}.svg").write_text(new)
