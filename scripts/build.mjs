import { cp,mkdir,rm } from 'node:fs/promises';
import { resolve,dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
for(const file of ['model.js','app.js','research.js','content.js'])execFileSync(process.execPath,['--check',file],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/model.test.mjs','tests/content.test.mjs'],{cwd:root,stdio:'inherit'});
const output=resolve(process.env.BUILD_DIR || resolve(root,'dist'));
// Only clear the named build destination; never accept source or its ancestors.
if(root===output||root.startsWith(output+'\\')||root.startsWith(output+'/'))throw new Error('Build destination cannot contain project source.');
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
for(const file of ['index.html','styles.css','app.js','model.js','research.js','content.js','icon.svg','docs','legacy'])await cp(resolve(root,file),resolve(output,file),{recursive:true});
console.log(`Static artifact built: ${output}`);