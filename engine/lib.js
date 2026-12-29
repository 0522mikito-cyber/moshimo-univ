import * as T from 'three';
const TL=await (await fetch('tl.json')).json(),$=i=>document.getElementById(i);
for(const f of ['400 50px "Dela Gothic One"','900 50px "Noto Sans JP"','700 50px "Noto Sans JP"'])await document.fonts.load(f,(await (await fetch('ep.js')).text())+JSON.stringify(TL));
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const W=new T.Scene(),cam=new T.PerspectiveCamera(48,1080/1920,.1,400);
const hemi=new T.HemisphereLight('#ffffff','#8a86b0',1.9);W.add(hemi);const sun=new T.DirectionalLight('#fff2d8',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;W.add(sun,sun.target);
let seed=7;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const {sin,cos,PI,max,min,abs,floor,round}=Math,cl=x=>max(0,min(1,x)),eo=x=>1-(1-cl(x))**3,io=x=>{x=cl(x);return x<.5?4*x**3:1-(2-2*x)**3/2},mx=(a,b,p)=>a+(b-a)*p,bk=x=>{x=cl(x)-1;return 1+2.7*x**3+1.7*x*x};
const mc={},M=c=>mc[c]??=new T.MeshLambertMaterial({color:c,flatShading:true});
const add=(p,g,c,x=0,y=0,z=0,sh=1)=>{const m=new T.Mesh(g,typeof c=='string'?M(c):c);m.position.set(x,y,z);m.castShadow=!!sh;m.receiveShadow=true;p.add(m);return m};
const bx=(p,w,h,d,c,x,y,z,sh)=>add(p,new T.BoxGeometry(w,h,d),c,x,y,z,sh),cy=(p,a,b,h,c,x,y,z,n=10)=>add(p,new T.CylinderGeometry(a,b,h,n),c,x,y,z),sp=(p,r,c,x,y,z,d=1)=>add(p,new T.IcosahedronGeometry(r,d),c,x,y,z);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x,y,z);p.add(g);return g};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.redraw=()=>{f(x,w,h);t.needsUpdate=true};return t}
const txt=(x,s,X,Y,z,c,f='"Dela Gothic One"',a='center')=>{x.font=`400 ${z}px ${f}`;x.textAlign=a;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y)};
const pl=(p,w,h,t,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(x,y,z);p.add(m);return m};
const sign=(p,w,h,lines,bg,fg,x,y,z,px=100)=>pl(p,w,h,tex(w*px|0,h*px|0,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);lines.forEach(([s,sz,col],i)=>txt(c,s,W/2,H*(i+.5)/lines.length+2,sz,col||fg))}),x,y,z);
// ---- 人物
function person(p,o={}){const {shirt='#ffc72e',pants='#33406b',hair='#2a2438',skin='#ffd3ae',apron,s=1}=o,g=G(p);g.scale.setScalar(s);
 const b=G(g),A={g,b};A.lg=[-.2,.2].map(x=>{const l=G(b,x,.85,0);bx(l,.3,.8,.32,pants,0,-.4,0);bx(l,.32,.18,.5,o.shoe||'#fff',0,-.77,.08);return l});
 cy(b,.38,.5,1.05,shirt,0,1.38,0,8);if(apron){bx(b,.74,.95,.1,apron,0,1.2,.44);bx(b,.3,.2,.04,'#fff',0,1.05,.51)}
 if(o.suit){bx(b,.26,.6,.08,'#fff',0,1.6,.4);bx(b,.1,.5,.06,'#d8342b',0,1.55,.46)}
 if(!o.suit&&!apron&&!o.happi){bx(b,.05,.32,.04,'#fff',-.1,1.62,.42);bx(b,.05,.32,.04,'#fff',.1,1.62,.42)}
 if(o.happi){bx(b,.12,.95,.06,'#fff',-.14,1.4,.44);bx(b,.12,.95,.06,'#fff',.14,1.4,.44);bx(b,1,.14,1,'#d8342b',0,1.08,0)}
 A.ar=[-1,1].map(q=>{const a=G(b,q*.46,1.78,0);cy(a,.13,.15,.75,shirt,0,-.36,0,7);sp(a,.16,skin,0,-.8,0);return a});
 const h=A.h=G(b,0,2.05,0);const hd=sp(h,.62,skin,0,.5,0,2);hd.scale.set(1,.98,.94);
 if(hair!='none'){const q=add(h,new T.SphereGeometry(.68,10,6,0,PI*2,0,PI*.5),hair,0,.58,-.07);q.rotation.x=-.28;if(!o.neat)[-.32,0,.32].forEach((x,i)=>{const c=add(h,new T.ConeGeometry(.2,.42,5),hair,x,1.1-abs(x)*.25,.28);c.rotation.set(.9,0,-x*1.4)})}
 if(o.side)[-1,1].forEach(q=>sp(h,.2,'#cfcfd8',q*.58,.5,-.12));
 if(o.long){bx(h,1.2,.95,.35,hair,0,.2,-.42)}
 A.ey=[-1,1].map(q=>{const e=G(h,q*.23,.55,.53);const w=sp(e,.155,'#fff',0,0,0,2);w.scale.z=.5;w.castShadow=false;const k=sp(e,.082,'#14142a',0,0,.075,2);k.scale.z=.5;k.castShadow=false;return e});
 A.br=[-1,1].map(q=>bx(h,.26,.06,.06,hair=='none'?'#8a8a98':hair,q*.24,.8,.55,0));
 A.mo=sp(h,.12,'#7a1f2b',0,.24,.55,2);A.mo.castShadow=false;A.mo.scale.set(1.2,.25,.35);
 if(o.beard){const c=sp(h,.3,'#f2f2f6',0,.02,.42);c.scale.set(1.3,.8,.6);A.mo.position.set(0,.2,.62)}
 if(o.glass)[-1,1].forEach(q=>add(h,new T.TorusGeometry(.2,.035,6,14),'#14142a',q*.23,.55,.66));
 if(o.band){const t=cy(h,.655,.655,.17,'#fff',0,.84,-.02,12);}
 if(o.cap){cy(h,.64,.68,.34,o.cap,0,.98,-.04,10)}
 A.set=(q={})=>{const w=q.walk;A.lg.forEach((l,i)=>l.rotation.x=w==null?0:sin(w+i*PI)*.85);b.position.y=w==null?(q.y||0):abs(sin(w))*.13+(q.y||0);
  const L=q.L??[w==null?.05:sin(w)*.9,-.14],r=q.R??[w==null?.05:-sin(w)*.9,.14];A.ar[0].rotation.set(L[0],0,L[1]);A.ar[1].rotation.set(r[0],0,r[1]);
  A.mo.scale.y=.25+(q.m||0)*1.3;A.mo.scale.x=1.2-(q.m||0)*.3;const bl=q.eye??1;A.ey.forEach(e=>{e.scale.set(max(1,bl),bl,1)});A.br.forEach((e,i)=>{e.position.y=.8+(q.br||0)*.14;e.rotation.z=(i?1:-1)*(q.an||0)});h.rotation.set(q.hx||0,q.hy||0,q.hz||0);b.rotation.x=q.lean||0};
 A.set();return A}
// 学生証キャラ
const cardTex=tex(600,420,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,600,420);x.fillStyle='#1b1b2f';x.fillRect(0,0,600,105);txt(x,'もしも大学',215,56,54,'#fff');txt(x,'学生証',495,57,36,'#ffdf2e');x.fillStyle='#ffb3a6';for(const a of[110,490]){x.beginPath();x.arc(a,290,30,0,7);x.fill()}x.fillStyle='#1b1b2f';for(const a of[210,390]){x.beginPath();x.arc(a,235,24,0,7);x.fill()}});
function mascot(p,s){const g=G(p);g.scale.setScalar(s);const b=G(g,0,1.35,0);bx(b,2.1,1.5,.18,'#fff',0,0,0);pl(b,2,1.4,cardTex,0,0,.1);const m=sp(b,.14,'#1b1b2f',0,-.38,.1,2);const ar=[-1,1].map(q=>{const a=G(b,q*1.05,-.1,0);cy(a,.06,.06,.6,'#1b1b2f',0,-.3,0,6);sp(a,.13,'#fff',0,-.62,0);return a});[-.45,.45].forEach(x=>{cy(g,.07,.07,.6,'#1b1b2f',x,.32,0,6);bx(g,.3,.12,.4,'#1b1b2f',x,.05,.06)});return{g,b,m,ar}}
// 群衆（インスタンス）
const SH=['#ff6b57','#3f8cff','#2fbf87','#ffc72e','#b06bff','#ff8fc0','#f4f4f8','#2fc4d6'],HA=['#2a2438','#5a3a28','#8a5a34','#1f1f2b','#c98f4a'];
function crowd(p,n,ap=1){const mk=(g,c)=>{const m=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:'#fff',flatShading:true}),n);m.castShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(typeof c=='string'?c:c[floor(rnd()*c.length)]));p.add(m);return m};
 const hairG=new T.SphereGeometry(.66,8,5,0,PI*2,0,PI*.55);const P={bo:mk(new T.CylinderGeometry(.36,.48,1.1,7),SH),l1:mk(new T.BoxGeometry(.3,.85,.32),'#33406b'),l2:mk(new T.BoxGeometry(.3,.85,.32),'#33406b'),a1:mk(new T.CylinderGeometry(.13,.13,.95,5),SH),a2:mk(new T.CylinderGeometry(.13,.13,.95,5),SH),he:mk(new T.IcosahedronGeometry(.6,1),['#ffd3ae','#f6c49c','#ffe0c4']),ha:mk(hairG,HA),e1:mk(new T.SphereGeometry(.1,6,5),'#14142a'),e2:mk(new T.SphereGeometry(.1,6,5),'#14142a')};if(ap)P.ap=mk(new T.BoxGeometry(.74,1,.1),['#1f7a55','#d8342b','#2450d8','#14142a']);
 for(let i=0;i<n;i++){const c=new T.Color;P.bo.getColorAt(i,c);P.a1.setColorAt(i,c);P.a2.setColorAt(i,c)}
 const r=new T.Object3D,k=new T.Object3D;r.add(k);const put=(m,i,x,y,z,rx=0,rz=0)=>{k.position.set(x,y,z);k.rotation.set(rx,0,rz);k.scale.setScalar(1);r.updateMatrixWorld(true);m.setMatrixAt(i,k.matrixWorld)};
 return{P,n,at(i,q){r.position.set(q.x,q.y||0,q.z);r.rotation.set(0,q.ry||0,0);r.scale.setScalar(max(.0001,q.s??1));const w=q.w,s=w==null?0:sin(w),up=q.up||0;
  put(P.bo,i,0,1.4,0);put(P.l1,i,-.2,.43,s*.35,-s*.8);put(P.l2,i,.2,.43,-s*.35,s*.8);
  put(P.a1,i,-.52,mx(1.4,2.15,up),-s*.3*(1-up),s*(1-up),up?.35:-.15);put(P.a2,i,.52,mx(1.4,2.15,up),s*.3*(1-up),-s*(1-up),up?-.35:.15);
  put(P.he,i,0,2.5,0);put(P.ha,i,0,2.6,-.07,-.25);put(P.e1,i,-.21,2.55,.54);put(P.e2,i,.21,2.55,.54);
  if(P.ap){if(q.ap){const a=q.ap;k.position.set(0,0,0);r.position.set(a.x,a.y,a.z);r.rotation.set(a.rx,a.ry,0);r.scale.setScalar(1);put(P.ap,i,0,0,0)}else put(P.ap,i,0,1.3,.45)}},
 done(){for(const m of Object.values(P))m.instanceMatrix.needsUpdate=true}}}
// ---- 街
const winT=(c,l)=>tex(256,512,(x)=>{x.fillStyle=c;x.fillRect(0,0,256,512);for(let i=0;i<4;i++)for(let j=0;j<9;j++){x.fillStyle=(i*7+j*5)%4?l:'#fff6c8';x.fillRect(22+i*58,22+j*54,38,32)}});
function city(p){const g=G(p);bx(g,260,1,260,'#c9ccd8',0,-.5,0,0);bx(g,26,.06,260,'#6d7288',0,.03,0,0);for(let i=0;i<26;i++)bx(g,.5,.02,4,'#fff',0,.08,-120+i*9.5,0);
 const T4=[winT('#f0a35e','#6fb6e8'),winT('#e9e4da','#5aa0d8'),winT('#7fa8d8','#dff2ff'),winT('#e07a6a','#8fd0ee'),winT('#8fc9a8','#dff2ff')];
 for(const s of[-1,1])for(let i=0;i<13;i++){const h=12+rnd()*22,w=8+rnd()*3,m=new T.MeshLambertMaterial({map:T4[floor(rnd()*5)]});const b=bx(g,w,h,9,m,s*(22+rnd()*4),h/2,34-i*10.5);bx(g,w+.6,.6,9.6,'#fff',b.position.x,h+.2,b.position.z)}
 for(let i=0;i<9;i++)for(const s of[-1,1]){const z=26-i*11;cy(g,.22,.3,2.2,'#7a5238',s*14.8,1.1,z,6);sp(g,1.7,i%2?'#3fae62':'#58c274',s*14.8,3.4,z);sp(g,1.2,'#4dbb6b',s*14.8+.4,4.6,z)}
 for(let i=0;i<7;i++){const h=30+rnd()*25;bx(g,14,h,8,new T.MeshLambertMaterial({map:T4[i%5]}),-45+i*15,h/2,-108)}
 const cs=[];for(let i=0;i<8;i++){const c=G(g,-40+i*13,26+rnd()*14,-70-rnd()*25);[0,1,2].forEach(k=>sp(c,3-abs(k-1),new T.MeshBasicMaterial({color:'#fff'}),k*2.8-2.8,0,0));c.traverse(m=>m.castShadow=false);cs.push(c)}return g}

export{T,TL,$,R,W,cam,hemi,sun,rnd,sin,cos,PI,max,min,abs,floor,round,cl,eo,io,mx,bk,M,add,bx,cy,sp,G,tex,txt,pl,sign,person,mascot,crowd,city,SH,HA};
