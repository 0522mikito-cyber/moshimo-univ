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
const sets={},S=n=>sets[n]=G(W);
// 1,2,8,9 群衆の街
{const g=S('city');city(g);const N=460,C=crowd(g,N),pos=[];for(let i=0;i<N;i++){const r=floor(i/16);pos.push([(i%16-7.5)*1.55+(rnd()-.5)*.6+(r%2)*.5,-r*1.75-2.5+(rnd()-.5)*.5,rnd()])}
 const hero=person(g,{apron:'#1f7a55'}),old=person(g,{hair:'none',side:1,shirt:'#9a8fb0',pants:'#6b5a4a',glass:1}),ten=person(g,{happi:1,shirt:'#27408f',band:1,neat:1});ten.g.position.set(0,1.4,4);const box=bx(g,2.6,1.4,2,'#c98f4a',0,.7,4);
 const con=[...Array(70)].map((_,i)=>{const m=bx(g,.28,.18,.04,SH[i%8],0,0,0,0);m.v=[(rnd()-.5)*16,rnd()*10+6,(rnd()-.5)*9+2,rnd()*9];return m});
 const ap=(i,u,x,z,r)=>{const f=max(0,u-r*.25),y=max(.08+r*.05,1.3+f*(13+r*5)-f*f*13);const gd=y<.2;return{x:x+(r-.5)*f*2.5*(gd?0:1)+(gd?(r-.5)*2:0),y,z:z+.5,rx:gd?-PI/2:f*7+r*4,ry:r*6}};
 sets.city.up=(n,u,c,d)=>{old.g.visible=n=='gone';hero.g.visible=n=='hook'||(n=='gone'&&u<.5);ten.g.visible=box.visible=n=='hire';con.forEach(m=>m.visible=n=='hire');
  if(n=='hook'){const th=u-1.75;pos.forEach(([x,z,r],i)=>C.at(i,{x,z,up:th>-.15?1:0,y:th>0?abs(sin(th*8+r*5))*.45:0,ap:th>0?ap(i,th,x,z,r):null}));hero.g.position.set(0,0,1.2);hero.set({L:th>-.15?[0,-2.7]:[-.2,-.2],R:th>-.15?[0,2.7]:[-.2,.2],m:th>-.1?.9:.15,br:th>0?1:0,y:th>0?abs(sin(th*8))*.4:0,eye:1.05});hero.b.children.forEach(k=>{if(k.position.z>.43&&k.position.y<1.25&&k.isMesh)k.visible=th<0});
   const p=io(u/2.9);cam.position.set(mx(1.2,-2,p),mx(2.7,12.5,p),mx(6.6,17,p));cam.lookAt(0,mx(2.6,2.2,p),mx(0,-7,p))}
  if(n=='gone'){const v=u-.95;pos.forEach(([x,z,r],i)=>{const k=cl((v-(-z/52)*.75-r*.12)/.16);C.at(i,{x,z,up:1,s:1-k,y:abs(sin(u*8+r*5))*.45*(1-k),ap:ap(i,2.2+u,x,z,r)})});old.g.position.set(-1,0,-6);old.set({hy:u>1.9?sin((u-1.9)*5)*.9:0,eye:u>1.9?1.25:1,br:u>1.9?1.2:0,m:u>2?.4:0});old.g.scale.setScalar(1);
   const p=io((u-1.75)/.4);cam.position.set(mx(-2,-.4,p),mx(12.5,2.8,p),mx(17,1.2,p));cam.lookAt(mx(0,-1,p),mx(2.2,2.1,p),mx(-7,-6,p))}
  if(n=='back'){const q=u-.7;pos.forEach(([x,z,r],i)=>{const Z=mx(-78,9,cl(q/1.7))+z*.8+r*2;C.at(i,{x:x*1.05,z:Z,w:q>0&&q<1.75?u*24+r*6:null,y:abs(sin(u*24+r*6))*.2,s:q>0?1:.0001,up:q>1.75?1:0})});cam.position.set(sin(u*50)*.09*cl(q),1.7+sin(u*61)*.09*cl(q),15);cam.lookAt(0,mx(5,2.6,cl(q/1.2)),-10)}
  if(n=='hire'){const q=1-cl((u-c.n9+.15)/.15);pos.forEach(([x,z,r],i)=>C.at(i,{x,z:z-1,up:q,y:abs(sin(u*9+r*6))*.6*q}));ten.set({L:[0,mx(-.15,-2.6,q)],R:[0,mx(.15,2.6,q)],m:q*(.3+.7*abs(sin(u*14))),br:1,y:abs(sin(u*9))*.3*q,eye:1.1,hy:(1-q)*sin(u*4)*.6});con.forEach(m=>{const [a,b,z,r]=m.v;m.position.set(a*eo(u/1.4),1+b*u*1.5-u*u*5,z+2);m.rotation.set(u*r,u*5,r)});cam.position.set(0,4.2,12.5-u*.8);cam.lookAt(0,3.5,0)}
  if(n=='hook')C.P.ap.visible=true;C.done()}}
// 3,6 コンビニ
{const g=S('conv');bx(g,26,1,60,'#e8ecf2',0,-.5,-14,0);bx(g,26,9,.5,'#f7f4ea',0,4.5,-9,0);bx(g,.5,9,30,'#eef3f0',-9,4.5,4,0);
 for(let i=0;i<3;i++){const y=1.2+i*1.5;bx(g,16,.15,1.2,'#b8c0cc',0,y,-8.2);for(let j=0;j<22;j++)bx(g,.5,.7+rnd()*.35,.5,SH[floor(rnd()*8)],-7.4+j*.7,y+.5,-8.1)}
 bx(g,18,.9,.12,'#1fa866',0,8,-8.6);sign(g,9,1.5,[['ダイガク マート',92]],'#fff','#1fa866',0,7.4,-8.4);
 bx(g,6.2,1.55,1.7,'#3f8cff',-2.2,.78,-3.6);bx(g,6.4,.14,1.9,'#fff',-2.2,1.6,-3.6);bx(g,1.1,.8,.7,'#3a4058',-3.6,2.05,-3.7);const sc=bx(g,1,.6,.08,'#9df0c0',-3.6,2.65,-3.9);
 const nt=sign(g,2.5,1.1,[['店員いません',36],['（ほんとに）',28]],'#fff','#d8342b',-.2,2.5,-2.95);
 const Q=[...Array(16)].map((_,i)=>{const a=person(g,{shirt:SH[(i*3+1)%8],hair:HA[i%5],long:i%3==1,neat:i%3!=0,glass:i%5==2,s:i%4==3?.78:1});a.g.position.set(-2+(i>4?(i-4)*1.15:0)*0+i*.42,0,-1.7+i*1.55);a.g.rotation.y=PI;const k=G(a.g,.55,.9,.4);bx(k,.7,.4,.5,'#ff6b57',0,0,0);return a});
 const boss=person(g,{suit:1,shirt:'#2c3350',pants:'#2c3350',hair:'none',side:1,beard:1,shoe:'#14142a'});boss.g.position.set(-1.6,0,-5.2);
 const on=G(g);const o1=add(on,new T.CylinderGeometry(.42,.42,.24,3),'#fff',0,0,0);o1.rotation.set(PI/2,PI,0);bx(on,.3,.3,.27,'#1d2b22',0,-.12,0);
 const gun=G(g);bx(gun,.18,.5,.2,'#14142a',0,-.2,0);bx(gun,.24,.22,.5,'#14142a',0,.08,.1);const beam=bx(gun,.03,.03,1.1,new T.MeshBasicMaterial({color:'#ff2020'}),0,.08,.7,0);
 sets.conv.up=(n,u,c)=>{const b=n=='boss';boss.g.visible=on.visible=gun.visible=b;nt.visible=!b;
  Q.forEach((a,i)=>{a.g.rotation.y=(!b&&i%3==1&&u>1.2)?PI+sin(u*3+i)*1.2:PI;a.set({hy:sin(u*2.4+i*2)*.5,L:[0,-.25+sin(u*14+i)*.05],lean:0,y:abs(sin(u*(b?9:6)+i*1.7))*.08})});
  if(!b){const p=io(u/2.3);cam.position.set(mx(.2,6.8,p),mx(3.4,8.5,p),mx(3.2,24,p));cam.lookAt(mx(-1.3,-.8,p),mx(2.2,1.4,p),mx(-3.6,4,p))}
  else{const s=u-c.s6;const tr=s>0;boss.set({L:tr?[-1.9,.35]:[-1.1,-.1],R:tr?[-1.7,-.25]:[-1.1,.1],hz:tr?.28:0,hx:tr?.05:0,m:tr&&s<1.5?.15+.5*abs(sin(u*13)):.05,br:tr?1:.2,eye:tr?1.15:1});on.position.set(-1.05,tr?2.45:2.05,-4.1);on.rotation.z=tr?sin(u*6)*.25:0;gun.position.set(-2.15,2.1,-4.15);gun.rotation.y=tr?1.45+sin(u*9)*.35:.6;beam.visible=tr&&floor(u*7)%2==0;
   const z=io((u-.0)/1.6);cam.position.set(mx(.6,-1.1,z),mx(3.6,2.9,z),mx(3.5,tr?.6:1,z));cam.lookAt(-1.5,2.35,-5)}
  Q.forEach(a=>a.g.visible=!b)}}
// 4 居酒屋
{const g=S('iza');bx(g,30,1,30,'#a9713f',0,-.5,0,0);bx(g,30,12,.5,'#7a4a2a',0,6,-9,0);for(let i=0;i<9;i++)bx(g,.35,12,.2,'#5c351d',-12+i*3,6,-8.7,0);
 const la=[...Array(6)].map((_,i)=>{const l=G(g,-7.5+i*3,7.3,-7.4);const m=cy(l,.65,.65,1.5,new T.MeshLambertMaterial({color:'#e5352b',emissive:'#a81810'}),0,0,0,10);cy(l,.4,.4,.2,'#14142a',0,.85,0);cy(l,.4,.4,.2,'#14142a',0,-.85,0);return l});
 ['枝豆','唐揚げ','生ビール','店長','のみ'].forEach((s,i)=>sign(g,1.1,3.4,[...s].map(k=>[k,70]),i>2?'#ffdf2e':'#fff6e0','#14142a',-5.4+i*2.7,4.2,-8.4,80));
 const cu=[];[[-3.6,-3],[3.6,-3],[-3.6,2],[3.6,2]].forEach(([x,z],i)=>{cy(g,1.5,1.5,.18,'#d79a5b',x,1.45,z,14);cy(g,.2,.3,1.4,'#5c351d',x,.7,z);[-1,1].forEach((s,j)=>{const a=person(g,{shirt:SH[(i*2+j)%8],hair:HA[(i+j)%5],neat:j,suit:i%2});a.g.position.set(x+s*1.9,0,z);a.g.rotation.y=-s*PI/2+ .5*s;cu.push(a);const m=G(g,x+s*.7,1.8,z);cy(m,.22,.2,.5,'#ffc72e',0,0,0,8);cy(m,.24,.24,.14,'#fff',0,.3,0,8)})});
 const t=[0,1,2,3].map(i=>person(g,{happi:1,shirt:'#27408f',band:1,neat:1}));const jug=G(g);cy(jug,.42,.38,.95,'#ffc72e',0,0,0,10);cy(jug,.46,.46,.24,'#fff',0,.58,0,10);const hd=add(jug,new T.TorusGeometry(.27,.07,6,12),'#fff',.5,0,0);
 const P=[[-3.6,-1],[3.6,-.6],[-1,3],[2.4,0],[-2.6,1],[0,-4]];
 sets.iza.up=(n,u,c)=>{la.forEach((l,i)=>l.rotation.z=sin(u*3+i)*.06);const s=u-c.t4,talk=s>-.1;cu.forEach((a,i)=>a.set({R:[-1.6-sin(u*7+i)*.35,.1],m:.4+.4*sin(u*9+i),y:abs(sin(u*7+i))*.08}));
  t.forEach((a,k)=>{const w=u*6-k*.16,i=floor(w)%6,p=io(w%1),A=P[(i+6)%6],B=P[(i+7)%6];a.g.visible=talk?k==0:w>0;if(!talk){a.g.position.set(mx(A[0],B[0],p),0,mx(A[1],B[1],p));a.g.rotation.y=Math.atan2(B[0]-A[0],B[1]-A[1]);a.set({walk:u*34,m:.8,eye:1.3,br:1,L:[-1.5,0],R:[-1.5,0]})}});
  jug.visible=talk;if(talk){const a=t[0];a.g.position.set(0,0,4.2);a.g.rotation.y=0;a.set({R:[-2.4,-.1],L:[-.5,-.7],m:.3+.7*abs(sin(u*15)),br:1.3,an:-.35,eye:1.15,y:abs(sin(u*20))*.04});jug.position.set(.62,2.55,5.05);jug.rotation.z=sin(u*12)*.1;const z=eo(s/.25);cam.position.set(0,mx(4,2.9,z),mx(13,10.2,z));cam.lookAt(0,2.5,4)}
  else{cam.position.set(sin(u*.9)*2,7.5-u*.6,14.5-u*.6);cam.lookAt(0,2.2,-1)}}}
// 5 塾
{const g=S('juku');bx(g,26,1,30,'#d9b98a',0,-.5,0,0);bx(g,26,12,.5,'#f3ecd8',0,6,-7,0);bx(g,13.4,6.4,.3,'#8a5a34',0,5.2,-6.7,0);
 pl(g,13,6,tex(1300,600,(x)=>{x.fillStyle='#1f5a46';x.fillRect(0,0,1300,600);txt(x,'1 + 1 = 田',650,215,190,'#fff');txt(x,'※テストに出ます',650,410,84,'#ffdf2e');txt(x,'講師：中2',1070,540,56,'#ffb3a6')}),0,5.2,-6.5);
 const te=person(g,{shirt:'#23263a',pants:'#23263a',glass:1,neat:1,s:.92});te.g.position.set(-2.6,.8,-4.2);bx(g,2.4,.8,1.8,'#c98f4a',-2.6,.4,-4.2);const st=cy(te.ar[1],.035,.035,1.9,'#fff',0,-1.6,0,5);
 const ss=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-5.1+i*3.4,z=.6+r*3.6;bx(g,2,.14,1.2,'#e6b877',x,1.35,z-1.1);bx(g,.14,1.3,.9,'#8a94a8',x-.8,.65,z-1.1);bx(g,.14,1.3,.9,'#8a94a8',x+.8,.65,z-1.1);bx(g,.8,.06,.6,'#fff',x,1.46,z-1.1);const a=person(g,{shirt:i%2?'#f4f4f8':'#23263a',pants:'#23263a',hair:HA[(i+r)%5],long:i%2,neat:i%3,s:.85});a.g.position.set(x,0,z);a.g.rotation.y=PI;ss.push(a)}
 sets.juku.up=(n,u)=>{const p=io((u-1.4)/.5),f=u>2.9;te.set({R:[-.3,2.2+sin(u*8)*.14],L:[-.6,-.5],m:.2+.6*abs(sin(u*12)),br:.8,hz:sin(u*4)*.08,hy:.2});ss.forEach((a,i)=>{const k=cl((u-1.9-i*.09)/.15);a.set({R:[0,mx(.15,2.9,k)],y:k*abs(sin(u*10+i))*.18})});
  cam.position.set(mx(3,-1.2,p),mx(6.4,4.6,p),mx(13.5,7.2,p));cam.lookAt(mx(0,-1.3,p),mx(3.4,3.7,p),-5.5);if(f){cam.position.set(0,6.2,14.5);cam.lookAt(0,3.6,-4)}}}
// 7,11 看板
{const g=S('wage');city(g);let val='時給 1,200円',bg='#fff',fg='#14142a';const T1=tex(950,1000,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.lineWidth=36;x.strokeStyle='#d8342b';x.strokeRect(18,18,w-36,h-36);const [a,b]=val.split(' ');txt(x,a,w/2,215,190,'#d8342b');let z=400;x.font=`400 ${z}px "Dela Gothic One"`;while(x.measureText(b).width>w-130){z-=10;x.font=`400 ${z}px "Dela Gothic One"`}txt(x,b,w/2,540,z,fg);txt(x,val.includes('終了')?'またのご応募を':'アルバイト急募！',w/2,830,88,'#14142a')});
 const B=G(g,0,0,-6);bx(B,10.2,10.7,.8,'#3a4058',0,9.5,0);const face=pl(B,9.5,10,T1,0,9.5,.45);[-3.6,3.6].forEach(x=>cy(B,.35,.45,5,'#3a4058',x,2.4,0,8));
 const coins=[...Array(90)].map(()=>{const m=cy(g,.5,.5,.14,new T.MeshLambertMaterial({color:'#ffcf26',emissive:'#7a5200'}),0,0,0,12);m.v=[(rnd()-.5)*20,rnd(),rnd()*9-3,rnd()*9];return m});
 const he=person(g,{shoe:'#fff'});he.g.position.set(-1.1,1.4,14);const bo=bx(g,5.6,1.4,2.4,'#c98f4a',0,.7,14);const ca=mascot(g,.62);ca.g.position.set(1.3,1.4,14.2);let last='';
 sets.wage.up=(n,u,c)=>{const o=n=='out';he.g.visible=ca.g.visible=bo.visible=o;let v,k;
  if(o){v='募集 終了';k=0;he.set({L:[-.1,-.1],R:[-2.35,-.35],hx:.12,hz:.1,m:.12,br:1.2,eye:1+.05*sin(u*4)});ca.b.rotation.z=sin(u*5)*.07;ca.ar[0].rotation.z=-2.4+sin(u*10)*.3;cam.position.set(0,4.2,30-u*.25);cam.lookAt(0,7.2,-6)}
  else{const a=[c.p1,c.p2,c.p3],i=a.filter(x=>u>=x-.05).length;v=['時給 1,200円','時給 1,500円','時給 3,000円','時給 10,000円'][i];k=i?1-eo((u-a[i-1]+.05)/.3):0;const z=[30,27,24,21.5][i];const sh=i==3?.16*(1-cl((u-c.p3)/.7)):0;cam.position.set(sin(u*70)*sh+[-3,2.5,-2,0][i],[3,4,6,8][i]+sin(u*83)*sh,z-6);cam.lookAt(0,7.4,-6)}
  const nb=v.includes('10,000')?'#ffdf2e':'#fff';if(v!=last){last=v;val=v;bg=nb;T1.redraw()}B.scale.setScalar(1+k*.1);
  coins.forEach(m=>{const[x,r,z,q]=m.v,w=u-c.p3-r*.35;m.visible=!o&&w>0;m.position.set(x,21-w*w*16-w*4+r*3,z);m.rotation.set(w*q,0,w*5)})}}
// 10 部屋
{const g=S('room');bx(g,22,1,20,'#c99a6a',0,-.5,0,0);bx(g,22,12,.5,'#8fb4c9',0,6,-5,0);bx(g,.5,12,20,'#7ea6bd',-7,6,0,0);
 pl(g,4.4,4,tex(440,400,(x)=>{const q=x.createLinearGradient(0,0,0,400);q.addColorStop(0,'#ff8a4a');q.addColorStop(1,'#ffd98a');x.fillStyle='#fff';x.fillRect(0,0,440,400);x.fillStyle=q;x.fillRect(18,18,404,364);x.fillStyle='#fff4c8';x.beginPath();x.arc(300,270,46,0,7);x.fill();x.fillStyle='#fff';x.fillRect(212,0,16,400)}),3.4,6.6,-4.7);
 sign(g,2.4,3.2,[['目標',70],['早起き',70]],'#fff','#d8342b',-3.4,6.4,-4.7);
 bx(g,7.4,.9,4.6,'#8a5a34',-.6,.45,-1.6);bx(g,7.2,.6,4.4,'#fff',-.6,1.1,-1.6);bx(g,1.9,.5,3,'#dfe6f5',-3.1,1.6,-1.6);const bl=bx(g,4.2,.7,4.5,'#3f8cff',1.1,1.55,-1.6);
 const h=person(g,{});h.g.position.set(-1.5,.75,-1.5);h.lg.forEach(l=>l.visible=false);[-.5,.1,.5].forEach((x,i)=>{const c=add(h.h,new T.ConeGeometry(.16,.7,5),'#2a2438',x,1.2,-.1);c.rotation.z=-x*1.3+.2});
 bx(g,2,1.5,1.7,'#e6b877',4.5,.75,.4);const ca=mascot(g,.72);ca.g.position.set(4.3,1.5,.5);
 sets.room.up=(n,u,c)=>{const a=u-c.h10,b=u-c.c10,e=u-c.h11,z=e>-.35;const up=eo(u/.4);h.b.rotation.z=0;h.set({hz:z?0:.18*sin(u*2),hx:b>0?.02:-.05,hy:b>-.1?(z?.35:.75):.25,m:z?(e>0?.55:.1):a>0&&a<1.6?.1+.4*abs(sin(u*11)):.05,eye:z?1.3:b>0?1:.42,br:z?1.4:-.3,R:a>.1&&!z&&b<0?[-.3,2.6+sin(u*16)*.1]:[-.2,.3],L:[-.2,-.3],y:(up-1)*1.2});
  const tk=b>0&&b<1.6;ca.m.scale.y=tk?.5+abs(sin(u*15))*1.1:.35;ca.b.rotation.z=tk?sin(u*7)*.09:0;ca.g.rotation.y=-.35;ca.ar[1].rotation.z=tk?2.2+sin(u*14)*.3:.2;ca.ar[0].rotation.z=-.2;
  if(z){const q=cl((e+.35)/1.9);cam.position.set(-.55,3.75,mx(4.4,3.2,q));cam.lookAt(-1.45,3.35,-1.5)}else if(b>-.12&&b<1.7){cam.position.set(2.7,3.5,6.4);cam.lookAt(4,2.7,.3)}else{cam.position.set(.4,4.9,10-u*.3);cam.lookAt(-.5,3.1,-1.5)}}}
const SET={hook:'city',gone:'city',conv:'conv',iza:'iza',juku:'juku',boss:'conv',wage:'wage',back:'city',hire:'city',room:'room',out:'wage'},SKY={city:'#7cc8ff',conv:'#bfe6ff',iza:'#3a2018',juku:'#f3ecd8',wage:'#7cc8ff',room:'#5c86a0'};
const LT={iza:[1.5,2.3,'#ffd9a0'],room:[1.5,2.3,'#ffc890']};
const pill=(a,v,b)=>`<span>${a}<i>${v}</i>${b}</span>`,f=x=>round(x).toLocaleString('en-US');
window.DUR=TL.dur;
window.render=t=>{let i=TL.scenes.findLastIndex(s=>t>=s[1]-1e-6);const[n,s,e,c]=TL.scenes[i],u=t-s,k=SET[n];for(const q in sets)sets[q].visible=q==k;W.background=new T.Color(SKY[k]);W.fog=k=='city'||k=='wage'?new T.Fog(SKY[k],70,190):null;
 const L=LT[k]||[1.9,2.6,'#fff2d8'];hemi.intensity=L[0];sun.intensity=L[1];sun.color.set(L[2]);const cz=k=='city'||k=='wage'?-12:k=='conv'?6:0,w=k=='city'||k=='wage'?34:k=='conv'?22:13;sun.position.set(14,30,cz+20);sun.target.position.set(0,0,cz);const sc=sun.shadow.camera;sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.far=110;sc.updateProjectionMatrix();
 sets[k].up(n,u,c,e-s);R.render(W,cam);
 let ti='',pi='';if(n=='hook')ti='もしも大学生が全員<br><b>同時にバイトを</b><br><b>辞めたら？</b>';if(n=='out')ti='時給<b>いくら</b>なら<br>戻る？';
 if(n=='gone')pi=pill('消えた人',f(200*eo((u-.9)/1.1)),'万人');if(n=='conv')pi=pill('レジ待ち',f(mx(3,87,io((u-.4)/1.9))),'分');if(n=='iza')pi=pill('店員',1,'人');if(n=='juku')pi=pill('先生の年齢',14,'歳');if(n=='boss')pi=pill('社長のレジ歴',0,'日');if(n=='back')pi=pill('戻った人',f(200*cl((u-.7)/1.6)),'万人');if(n=='hire'&&u<c.n9-.1)pi=pill('採用','200','万人');if(n=='hire'&&u>=c.n9-.1)pi=pill('欠席',1,'人');if(n=='room'&&u<c.c10)pi=pill('起きた時間','18:42','');
 $('ti').innerHTML=ti;$('ti').style.transform=n=='hook'?`scale(${1+.04*(1-eo(u/.25))})`:`scale(${bk(u/.3)})`;$('pi').innerHTML=pi;$('pi').style.transform=`scale(${bk((u+.08)/.25)})`;
 const cp=TL.caps.find(q=>t>=q[0]&&t<q[1]);const col=cp&&({t:'#8fe0ff',s:'#ffb27a',h:'#ffe45c',c:'#9dffc4'}[cp[3]]||'#fff');$('ca').innerHTML=cp&&n!='hook'&&n!='out'?`<div class=ol style="color:${col};transform:scale(${bk((t-cp[0]+.05)/.14)})">${cp[2]}</div>`:'';
 $('no').innerHTML=n=='gone'?'※大学生の数と就労率から計算した概算。この先は想像です':n=='out'?'声：VOICEVOX（雀松朱司・玄野武宏・麒ヶ島宗麟・白上虎太郎）':'';
 $('fl').style.opacity=i&&n!='gone'&&n!='hire'?.55*(1-cl(u/.1)):0};
render(0);window.ok=1;
