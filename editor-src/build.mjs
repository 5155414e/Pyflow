import {build} from 'esbuild'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import path from 'node:path'
const dest=process.argv[2]||'../public'
const {metafile}=await build({entryPoints:['editor.mjs'],bundle:true,minify:true,format:'iife',target:'es2021',metafile:true,outfile:path.join(dest,'python-editor.js')})
const files=new Map()
for(const name of Object.keys(metafile.inputs)){
  if(!name.includes('node_modules/'))continue
  let root=path.dirname(name)
  while(root!=='.'&&!existsSync(path.join(root,'LICENSE')))root=path.dirname(root)
  if(root==='.')throw Error(name)
  const meta=JSON.parse(readFileSync(path.join(root,'package.json')))
  files.set(meta.name+' '+meta.version,readFileSync(path.join(root,'LICENSE'),'utf8'))
}
writeFileSync(path.join(dest,'licenses/codemirror.txt'),Array.from(files,([key,s])=>key+'\n\n'+s.trim()).join('\n\n\n')+'\n')
