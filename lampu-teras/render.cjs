const fs=require('fs'),path=require('path'),url=require('url'),{chromium}=require('playwright-core')
const test=process.argv.includes('--test'),folder=test?'proof':'frames'
const art=process.env.ART||'art'
const assetNames=['armchair','bush-round-01','coconut-palm','lineside-shrub','potted-plant','sedan-01','streetlamp-01','tree-oak-01']
let lib={}
for(const n of assetNames){
 const p=path.join(art,n+'.glb')
 if(fs.existsSync(p))lib[n]=fs.readFileSync(p).toString('base64')
}
console.log('art',Object.keys(lib).length)
fs.mkdirSync(folder,{recursive:true})
const packed=require('esbuild').buildSync({entryPoints:['film.js'],bundle:true,write:false,minify:true,stdin:undefined,logLevel:'warning',alias:undefined,external:[],loader:{'.json':'json'}})
const source=packed.outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--enable-gpu','--use-angle=gl','--ignore-gpu-blocklist','--allow-file-access-from-files']})
 try{
 const p=await b.newPage()
 p.on('pageerror',e=>console.error('ERROR',e.message,e.stack?.slice(0,300)));p.on('console',x=>{if(x.type()!=='debug')console.error(x.text().slice(0,300))})
 await p.goto(url.pathToFileURL(path.resolve('index.html')).href+'?w='+(test?360:720))
 await p.evaluate(data=>window.art=data,lib)
 await p.addScriptTag({content:source})
 await p.waitForFunction(()=>typeof window.grab==='function',null,{timeout:18000})
 const times=test?[.2,2.55,4.26,4.81,7.67,9.11,10.25,11.31,12.56,13.94,15.87,18,20.4,22.61,24.38,25.67,26.92,28.83,30,31.88]:Array.from({length:768},(_,i)=>i/24)
 for(let i=0;i<times.length;i++){
 let name=folder+'/'+String(i).padStart(4,'0')+'.jpg'
 if(process.argv.includes('--resume')&&fs.existsSync(name))continue
 const jpg=await p.evaluate(t=>window.grab(t),times[i])
 fs.writeFileSync(name,Buffer.from(jpg,'base64'))
 if(i%48===0)console.log(i,times[i])
 }
 }finally{await b.close()}
})()
