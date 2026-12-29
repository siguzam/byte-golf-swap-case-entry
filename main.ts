import{readdir,readFile,writeFile,mkdir}from'node:fs/promises';import{join}from'node:path';
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output';await mkdir(o,{recursive:true});for(let f of await readdir(i))if(f.endsWith('.in')){let b=await readFile(join(i,f));for(let n=0;n<b.length;n++)if((b[n]|32)>=97&&(b[n]|32)<=122)b[n]^=32;if(b.length){while(b.at(-1)==10)b=b.subarray(0,-1);b=Buffer.concat([b,Buffer.from('\n')])}await writeFile(join(o,f.slice(0,-3)+'.out'),b);
}
