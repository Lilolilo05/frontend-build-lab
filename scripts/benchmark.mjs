import {spawnSync} from 'node:child_process';
import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import os from 'node:os';
const runs=5, npm=process.platform==='win32'?'npm.cmd':'npm';
async function files(dir){let result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())result.push(...await files(p));else result.push(p)}return result}
const result={date:new Date().toISOString(),node:process.version,platform:os.platform()+' '+os.release(),cpu:os.cpus()[0].model,method:'5 последовательных production-сборок, время процесса npm; зависимости установлены, кэш ОС не очищался',tools:{}};
for(const tool of ['vite','webpack']){let times=[];for(let i=0;i<runs;i++){const start=performance.now();const run=spawnSync(npm,['run','build:'+tool],{shell:process.platform==='win32',encoding:'utf8'});if(run.status!==0)throw Error(run.stdout+'\n'+run.stderr);times.push(Math.round(performance.now()-start))}const fs=await files('dist/'+tool);let sizes=[];for(const f of fs){const data=await readFile(f);sizes.push({file:f.replaceAll('\\','/'),bytes:data.length,gzip:gzipSync(data).length})}const sorted=[...times].sort((a,b)=>a-b);result.tools[tool]={runs_ms:times,median_ms:sorted[2],files:sizes,total_bytes:sizes.reduce((a,f)=>a+f.bytes,0),total_gzip:sizes.reduce((a,f)=>a+f.gzip,0)};}
await mkdir('results',{recursive:true});await writeFile('results/benchmark.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
