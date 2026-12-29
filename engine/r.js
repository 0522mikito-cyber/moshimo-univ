const {chromium}=require('playwright'),fs=require('fs');const W=__dirname;
(async()=>{const [,,m,a]=process.argv;const N=Math.round(JSON.parse(fs.readFileSync(W+'/tl.json')).dur*30);const b=await chromium.launch();
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));await p.goto('http://127.0.0.1:8123/v.html');await p.waitForFunction('window.ok',null,{timeout:40000});return p};
fs.mkdirSync(W+'/f',{recursive:true});
if(m=='s'){const L=a.split(',').map(Number);await Promise.all([0,1,2].map(async w=>{const p=await mk();for(let i=w;i<L.length;i+=3){await p.evaluate(t=>render(t),L[i]);await p.screenshot({path:`${W}/s${String(i).padStart(2,'0')}.jpg`,type:'jpeg',quality:90})}}))}
else{const [F0,F1]=m=='r'?a.split('-').map(Number):[0,N];await Promise.all([0,1,2,3].map(async w=>{const p=await mk();for(let i=F0+w;i<Math.min(F1,N);i+=4){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${W}/f/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94})}}))}
await b.close()})()
