import {T,TL,$,R,W,cam,hemi,sun,rnd,sin,cos,PI,max,min,abs,floor,round,cl,eo,io,mx,bk,M,add,bx,cy,sp,G,tex,txt,pl,sign,person,mascot,crowd,city,SH,HA} from './lib.js';
const sets={},S=n=>sets[n]=G(W),talk=(u,c,k)=>u>=c[k]&&u<c[k+'e']?.15+.75*abs(sin(u*14)):0,H=h=>h/170;
const shot=(a,b)=>{cam.position.set(...a);cam.lookAt(...b)},lerp=(a,b,p)=>a.map((x,i)=>mx(x,b[i],p));
const emi=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e});
// 0 ハトに追われる
{const g=S('hook');const ct=city(g);ct.scale.setScalar(3.2);ct.position.set(0,-.1,-10);
 const h=person(g),bd=G(g),b=G(bd);const gr='#8b93a8';const bo=sp(b,1.7,gr,0,2.5,0,2);bo.scale.set(.95,.9,1.35);const tl=bx(b,1.3,.3,1.8,'#5f667c',0,2.7,-2.6);tl.rotation.x=-.2;
 const nk=G(b,0,3.3,1.4);cy(nk,.55,.85,1.5,'#4f8f7d',0,.5,.1,9).rotation.x=.25;const hd=G(nk,0,1.6,.4);sp(hd,.75,'#7d86a0',0,0,0,2);const bk1=add(hd,new T.ConeGeometry(.22,.9,6),'#f0a030',0,-.12,.95);bk1.rotation.x=PI/2;[-1,1].forEach(q=>{sp(hd,.25,'#ff8a30',q*.55,.18,.36,2);sp(hd,.14,'#14142a',q*.66,.18,.5,2)});
 const wg=[-1,1].map(q=>{const w=G(b,q*1.5,3,0);const m=sp(w,1.2,'#6e7690',0,-.4,-.3,1);m.scale.set(.25,.75,1.4);return w});const lg=[-.6,.6].map(x=>{const l=G(bd,x,1.4,0);cy(l,.11,.11,1.4,'#f07a50',0,-.7,0,6);bx(l,.6,.1,.8,'#f07a50',0,-1.35,.25);return l});
 const can=G(g,-6,0,-14);cy(can,2,2,7,'#d8342b',0,3.5,0,18);cy(can,1.8,1.8,.3,'#c9ced8',0,7.1,0,18);
 sets.hook.up=(n,u,c)=>{const w=u*22;h.g.position.set(sin(u*2.2)*1.1,0,2.5);h.g.rotation.y=cos(u*2.2)*.35;h.set({walk:w*1.25,L:[-2.6+sin(w)*.4,-.4],R:[-2.6-sin(w)*.4,.4],m:.6+.4*sin(u*20),br:1.4,eye:1.25});
  const z=mx(-5.5,-2.2,io(u/3.6));bd.position.set(sin(u*2.2-.5)*1.3,abs(sin(w*.6))*.25,z);bd.rotation.y=cos(u*2.2-.5)*.2;lg.forEach((l,i)=>l.rotation.x=sin(w*.6+i*PI)*.8);nk.position.z=1.4+sin(w*1.2)*.3;const pk=max(0,sin(u*4.2-1.2))**6;nk.rotation.x=pk*1.0;wg.forEach((q,i)=>q.rotation.z=(i?1:-1)*(.2+abs(sin(w*.8))*.7));
  can.position.z=((u*13+4)%60)-46;ct.position.z=-10+((u*13)%30.4);shot([1.2+sin(u*30)*.05,2.3,11.5],[0,3.5,0])}}
// 1 ルール
{const g=S('rule');bx(g,60,1,40,'#ffd23d',0,-.5,0,0);bx(g,60,40,.5,'#ffe27a',0,10,-6,0);const h=person(g);h.g.position.set(-1,.3,0);bx(g,3.4,.3,2.6,'#fff',-1,.15,0);bx(g,.35,6,.35,'#3a4058',.9,3,-.6);
 for(let i=0;i<=18;i++)bx(g,i%5?.3:.6,.05,.1,'#fff',.65,.3+i*.17,-.38,0);const bar=bx(g,2.2,.16,.7,'#d8342b',-.2,3.7,-.3);
 const cs=[...Array(8)].map((_,i)=>{const m=G(g);const q=cy(m,.55,.55,.14,'#d5dae4',0,0,0,18);q.rotation.x=PI/2;pl(m,1,1,tex(128,128,x=>txt(x,'100',64,66,52,'#5a6278')),0,0,.08);return m});
 sets.rule.up=(n,u,c)=>{const k=[1.35,1.75,2.1,2.4].map(a=>eo((u-a)/.15)).reduce((a,b)=>a+b,0),s=1-k*.045;h.g.scale.setScalar(s);const y=3.36*s+.42;bar.position.y=y;h.set({hx:u>1.3?-.12:0,eye:1+.2*cl((u-1.3)*5),br:u>1.3?1:0,m:u>1.35?.35:0,L:[-.1,-.2-.3*cl(k)],R:[-.1,.2+.3*cl(k)],hy:u<1.2?sin(u*3)*.3:0});
  cs.forEach((m,i)=>{const w=u-1.3-i*.17;m.visible=w>0;m.position.set(1.6+w*(1.4+i%3*.7),2+w*4.5-w*w*8,1.5+(i%2)*.5);m.rotation.y=w*8});shot([mx(-1.5,-.4,io(u/3)),3.2,mx(11.5,9.4,io(u/3))],[-.1,2.5,0])}}
// 2 映画館
{const g=S('cine');bx(g,40,1,30,'#8a2438',0,-.5,0,0);bx(g,40,16,.5,'#3a1a30',0,8,-6,0);bx(g,9,2,1.6,'#d8a23a',1.4,1,-3);bx(g,9.4,.16,1.9,'#fff',1.4,2.08,-3);
 sign(g,6.4,2.7,[['一般 2,000円',80,'#fff'],['大学生 1,500円',80,'#ffdf2e']],'#14142a','#fff',0,5.75,-5.6);for(let i=0;i<14;i++)sp(g,.13,emi('#ffe9a0','#ffcf40'),-3.1+i*.48,7.35,-5.5);
 const cl0=person(g,{shirt:'#d8342b',neat:1,long:1});cl0.g.position.set(1.8,.4,-4.4);const pc=G(g,3.1,2.2,-2.7);cy(pc,.5,.38,1,'#fff',0,.5,0,10);cy(pc,.51,.45,.4,'#d8342b',0,.55,0,10);for(let i=0;i<14;i++)sp(pc,.18,'#fff3c4',(rnd()-.5)*.7,1.05+rnd()*.25,(rnd()-.5)*.7,1);
 const h=person(g);h.g.position.set(-1.1,0,-.6);
 sets.cine.up=(n,u,c)=>{const a=eo((u-c.n3e+.35)/.2),z=u>c.h3-.12;h.g.scale.setScalar(mx(1,H(165),a));const se=u>.9&&u<2.4;h.g.rotation.y=z?.15:u<.9?.5:.1;h.set({L:se?[-.4+sin(u*22)*.35,.25]:z?[-.2,-.9]:[0,-.15],R:se?[-.4-sin(u*22)*.35,-.25]:z?[-.2,.9]:[0,.15],br:se?1.2:z?.3:.6,eye:se?1.2:z?.62:1,m:z?talk(u,c,'h3'):se?.3:.05,hz:z?.16:0,hx:se?.25:0});cl0.set({hz:sin(u*3)*.05,L:[-.6,-.1],R:[-.6,.1]});
  if(z)shot([-1,3.1,5.2],[-1.05,2.6,-.6]);else{const p=io(u/2.6);shot(lerp([2.2,5,11],[.1,3.7,9],p),lerp([.3,5,-4],[-.1,3.9,-2],p))}}}
// 3 博物館
{const g=S('muse');bx(g,40,1,30,'#b98a58',0,-.5,0,0);bx(g,40,18,.5,'#efe6d2',0,9,-6,0);bx(g,40,.8,.6,'#7a4a2a',0,.4,-5.7);
 sign(g,4.4,2.2,[['会員校の学生',56,'#d8342b'],['無料',104,'#d8342b']],'#fff','#d8342b',-1.1,6.5,-5.6);
 bx(g,3,1.5,3,'#fff',2.2,.75,-2);sign(g,1.6,.6,[['はにわ',44]],'#fff3dc','#14142a',2.2,.8,-.45);
 const k=G(g,2.2,1.5,-2),c0='#d98a4f';cy(k,1,1.15,2.4,c0,0,1.2,0,10);cy(k,1.2,1.2,.2,'#b86f3a',0,.7,0,10);const hd=G(k,0,2.4,0);const dm=sp(hd,1,c0,0,.5,0,2);dm.scale.y=1.15;const ey=[-1,1].map(q=>{const e=sp(hd,.2,'#14142a',q*.38,.65,.84,2);e.scale.set(1,1.35,.45);return e});const mo=sp(hd,.17,'#14142a',0,.12,.95,2);mo.scale.z=.4;
 const a1=G(k,-1.05,1.9,0);cy(a1,.24,.28,1.3,c0,-.35,.5,0,7).rotation.z=.5;const a2=G(k,1.05,1.7,0);cy(a2,.24,.28,1.3,c0,.35,-.45,0,7).rotation.z=.5;
 const h=person(g);h.g.position.set(-1.5,0,.2);
 sets.muse.up=(n,u,c)=>{const a=eo((u-c.n4e+.45)/.2),t=talk(u,c,'g4'),z=u>c.g4-.2;h.g.scale.setScalar(mx(H(165),H(155),a));h.g.rotation.y=u>c.g4-.5?.75:.25;h.set({R:u<c.n4e-.4?[-1.5,.1]:[-.1,.2],br:u>2.2?1.1:.2,m:a>0&&!z?.5:.05,eye:u>2.2?1.15:1,hx:z?-.3:0,y:a>0&&a<1?.2:0});
  mo.scale.y=t?.5+t*1.3:.8;hd.rotation.z=z?-.22:0;hd.rotation.y=z?-.75:0;hd.rotation.x=z?.25:0;a1.rotation.z=sin(u*(t?9:2))*.12;ey.forEach(e=>e.scale.y=z?.5:1.35);
  if(z)shot([-3.2,3.4,7.2],[.5,3.4,-1]);else{const p=io(u/2.8);shot(lerp([-1,6.4,12.5],[.1,4.6,11.6],p),lerp([0,5.8,-4],[.45,4.1,-2],p))}}}
// 4 サブスク
{const g=S('subs');bx(g,30,1,26,'#c99a6a',0,-.5,0,0);bx(g,30,16,.5,'#6a5ca8',0,8,-5,0);bx(g,7,1,4.4,'#8a5a34',0,.5,-1);bx(g,6.8,.6,4.2,'#fff',0,1.25,-1);bx(g,6.9,.3,4.3,'#2fc4d6',0,1.5,-1);
 let mo=1;const cal=tex(500,500,x=>{x.fillStyle='#fff';x.fillRect(0,0,500,500);x.fillStyle='#d8342b';x.fillRect(0,0,500,110);txt(x,'経過',250,58,64,'#fff');txt(x,mo+'か月',250,300,mo>9?120:140,'#14142a')});pl(g,3,3,cal,-2.3,6.9,-4.7);
 pl(g,2.3,3.1,tex(460,620,x=>{x.fillStyle='#14142a';x.fillRect(0,0,460,620);txt(x,'普通',230,110,80,'#fff');txt(x,'1,080円',230,225,84,'#fff');x.fillStyle='#ffdf2e';x.fillRect(0,310,460,310);txt(x,'学生',230,410,80,'#14142a');txt(x,'580円',230,525,100,'#d8342b')}),1.9,6.8,-4.7);
 const h=person(g);h.g.position.set(0,1.65,-.4);const hp=G(g);const ar=add(hp,new T.TorusGeometry(.78,.09,6,18,PI),'#14142a',0,.1,0);[-1,1].forEach(q=>{const e=cy(hp,.36,.36,.3,'#ff6b57',q*.78,0,0,12);e.rotation.z=PI/2});
 const nt=[...Array(9)].map((_,i)=>{const q=G(g);sp(q,.2,SH[i%8],0,0,0,1);bx(q,.07,.8,.07,SH[i%8],.17,.4,0);bx(q,.35,.1,.07,SH[i%8],.32,.78,0);return q});
 sets.subs.up=(n,u,c)=>{const p=cl((u-.5)/3),st=floor(p*11.99),fr=eo((p*12-st)/.4),v=mx(155,95,min(1,(st+fr)/12)),s=H(v);const m=min(12,st+1);if(m!=mo){mo=m;cal.redraw()}
  const dn=u>c.m5-.1;h.g.scale.setScalar(s);const bob=abs(sin(u*8))*.12*(dn?0:1);h.set({hz:dn?0:sin(u*8)*.13,eye:dn?1.3:.2,br:dn?1.4:.2,m:dn?.6:.12,L:dn?[-.1,-.5]:[-1,.2+sin(u*8)*.2],R:dn?[-.1,.5]:[-1,-.2-sin(u*8)*.2],y:bob});
  const top=1.65+(2.55+bob)*s;hp.position.set(0,mx(top,1.65+.62,cl((v-128)/-20)),-.4);hp.rotation.z=dn?.12:sin(u*8)*.1;hp.rotation.x=dn?-.15:0;
  nt.forEach((q,i)=>{const w=((u*.55+i/9)%1);q.visible=!dn;q.position.set((i%2?1:-1)*(1.3+w*1.6+i*.08),2.6+w*3.4,.4);q.scale.setScalar(sin(w*PI));q.rotation.z=sin(u*4+i)*.3});
  const z=io((u-c.m5+.3)/.4);shot(lerp([.4,4.9,11.2],[0,3.5,7],z),lerp([0,4.4,-1],[0,3.1,-.6],z))}}
// 5 駅
{const g=S('stat');bx(g,60,1,16,'#b9bfcc',0,-.5,3,0);bx(g,60,.04,.8,'#ffcf26',0,.02,-2.6,0);bx(g,60,16,.5,'#a9d4ea',0,8,-14,0);const tr=G(g,0,0,-6.5);bx(tr,60,5,4,'#fff',0,2.9,0);bx(tr,60.1,.5,4.1,'#2450d8',0,1.5,0);for(let i=0;i<14;i++)bx(tr,1.7,1.4,.1,'#1d2740',-18+i*2.8,3.8,2.03);
 sign(g,6,1.7,[['のりば 3',72,'#fff'],['ふるさと 方面',62,'#ffdf2e']],'#1c2b5a','#fff',0,6.7,-2.2);[-2.6,2.6].forEach(x=>cy(g,.06,.06,5,'#5a6278',x,10,-2.3));
 const h=person(g);h.g.position.set(-1,0,.4);const tk=bx(h.b,.7,.4,.04,'#ff9ad0',.62,1.1,.35);const e=person(g,{shirt:'#1f2c55',pants:'#1f2c55',cap:'#1f2c55',neat:1,shoe:'#14142a',s:1.12});e.g.position.set(1.5,0,-.3);bx(e.h,.95,.08,.5,'#14142a',0,.85,.5);
 sets.stat.up=(n,u,c)=>{const a=eo((u-c.n6e+.5)/.25),b=u>c.e6-.3,d=u>c.h6-.1;h.g.scale.setScalar(mx(H(95),H(55),a));const ln=eo((u-c.e6+.35)/.35);e.g.rotation.y=-.95*ln;e.set({lean:.42*ln,hx:.2*ln,m:talk(u,c,'e6'),L:[-.5*ln,-.1],R:[-.9*ln,.1],br:ln,eye:1.05});h.g.rotation.y=b&&!d?.8:.1;h.set({hx:b&&!d?-.5:0,m:d?talk(u,c,'h6')*.6:a>0&&!b?.6:.05,br:b?-.4:1,eye:d?.55:b?.8:1.1,walk:u<1.6?u*16:null});h.g.position.x=mx(-4.5,-1,io(u/1.6));tr.position.x=mx(0,34,cl((u-.2)/2.4)**2);
  if(d){const p=cl((u-c.h6)/1.6);shot([-1,1.1,mx(3.7,2.9,p)],[-1,.86,.4])}else{const p=io((u-c.n6e+.6)/.7);shot(lerp([.2,4.6,12.5],[-.8,2.6,8],p),lerp([0,4.4,-2],[.2,2.1,0],p))}}}
// 6 巨大な友だち
{const g=S('big');city(g);const f=person(g,{shirt:'#ff8fc0',hair:'#8a5a34',long:1,pants:'#f4f4f8',shoe:'#d8342b',s:14});f.g.position.set(0,0,-46);const C=crowd(g,46,0),P=[...Array(46)].map(()=>[(rnd()-.5)*22,-rnd()*26+8,rnd()]);
 const cl1=[...Array(6)].map((_,i)=>{const c=G(g,(i%2?1:-1)*(12+rnd()*6),23+i*3.2,-40+rnd()*14);[0,1,2].forEach(k=>sp(c,2.6-abs(k-1),new T.MeshBasicMaterial({color:'#fff'}),k*2.4-2.4,0,0));c.traverse(m=>m.castShadow=false);return c});
 sets.big.up=(n,u,c)=>{const t=talk(u,c,'f7'),z=u>c.f7-.25;f.set({m:t||.12,R:z?[0,2.7+sin(u*9)*.25]:[0,.15],L:[0,-.15],hz:sin(u*2)*.06,br:.6,eye:u%1.7<.1?.15:1,hx:z?.1:0});cl1.forEach((q,i)=>q.position.x+=0);P.forEach(([x,Z,r],i)=>C.at(i,{x,z:Z,ry:PI,up:1,y:abs(sin(u*8+r*6))*.3}));C.done();
  const p=io(u/2.5),q=.12*(1-cl(u/.6));if(!z)shot([sin(u*60)*q,2,26],[0,mx(5,23,p),-46]);else shot([5,33,2-(u-c.f7)*1.5],[0,34.5,-46])}}
// 7 机の上で3cm
{const g=S('desk');bx(g,120,1,80,'#d9a566',0,-.5,0,0);for(let i=0;i<9;i++)bx(g,120,.02,.12,'#c48f50',0,.01,-26+i*6,0);bx(g,120,60,.5,'#a6dcf2',0,30,-34,0);const h=person(g);h.g.position.set(-.4,0,1.5);
 const er=G(g,-4.6,1,-1.5);bx(er,5,2,2.4,'#fff',0,0,0);bx(er,3.4,2.06,2.46,'#2450d8',.7,0,0);pl(er,3,1.2,tex(300,120,x=>txt(x,'消しゴム',150,62,62,'#fff')),.7,0,1.25);er.rotation.y=.35;
 const co=G(g,2.5,1.15,.3);const q=cy(co,1.15,1.15,.2,'#d5dae4',0,0,0,24);q.rotation.x=PI/2;pl(co,2,2,tex(256,256,x=>{txt(x,'100',128,120,104,'#5a6278');txt(x,'円',128,200,44,'#5a6278')}),0,0,.11);co.rotation.set(-.12,-.25,0);
 const pn=G(g,1,.45,-5);const pc=cy(pn,.42,.42,17,'#ffc72e',0,0,0,6);pc.rotation.z=PI/2;const tp=add(pn,new T.ConeGeometry(.42,1.2,6),'#f2d5a8',-9.1,0,0);tp.rotation.z=PI/2;
 bx(g,17,.9,12,'#d8342b',3,.45,-15);bx(g,16.4,.7,11.6,'#fff',3,.5,-14.7);const dp=G(g,7,0,-9);const db=cy(dp,1.3,1.3,12,'#fffbe8',0,1.3,0,14);db.rotation.z=PI/2;cy(dp,1.36,1.36,1,'#d8342b',0,1.3,0,14).rotation.z=PI/2;pl(dp,8.5,1.5,tex(850,150,x=>txt(x,'卒業証書',250,78,110,'#14142a')),1.9,1.4,1.32);
 sets.desk.up=(n,u,c)=>{const z=u>c.h8-.1;h.set({L:z?[0,-2.6+sin(u*18)*.4]:[-.05,-.15],R:z?[0,2.6-sin(u*18)*.4]:[-.05,.15],m:talk(u,c,'h8')||.08,y:z?abs(sin(u*12))*.5:0,br:1,eye:z?1.2:1,hy:z?0:sin(u*2.4)*.7,hx:z?-.2:0});const p=io((u-.5)/2.2);shot(lerp([1.4,2.6,8],[2.2,9.5,21],p),lerp([-.4,2.4,1],[.6,3.6,-3],p));if(z)shot([.8,4.6,11],[-.2,2.9,0])}}
// 8 財布の中
const lamp=new T.PointLight('#ffd9a0',0,60,1.1);W.add(lamp);
{const g=S('wal');bx(g,40,1,40,'#5c351d',0,-.5,0,0);bx(g,40,30,.6,'#4a2916',0,14,-9,0);[-1,1].forEach(q=>{const w=bx(g,.6,30,40,'#4a2916',q*12,14,0,0)});for(let i=0;i<16;i++)bx(g,1.2,.12,.08,'#c99a6a',-11+i*1.5,.9,-8.6,0);
 const m=mascot(g,3.1);m.g.position.set(0,0,-4);const wb=new T.LineBasicMaterial({color:'#e8e4f0'});const ln=p=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(p.map(q=>new T.Vector3(...q))),wb);return l};const w0=G(m.b,.98,.7,.13);for(let i=0;i<4;i++){const a=PI+i*PI/6;w0.add(ln([[0,0,0],[cos(a)*.95,sin(a)*.95,0]]))}for(const r of[.3,.55,.8])w0.add(ln([0,1,2,3].map(i=>[cos(PI+i*PI/6)*r,sin(PI+i*PI/6)*r,0])));
 const h=person(g);h.g.position.set(0,0,3.4);const pk=G(g,-7.4,3.6,-5);pk.rotation.set(0,.4,.12);bx(pk,4.4,6.6,.3,'#ff7eb0',0,0,0);pl(pk,4,6,tex(400,600,x=>{txt(x,'ポイント',200,120,80,'#14142a');txt(x,'カード',200,220,80,'#14142a');for(let i=0;i<6;i++){x.fillStyle=i<4?'#ffdf2e':'#fff';x.beginPath();x.arc(90+i%3*110,370+floor(i/3)*120,42,0,7);x.fill()}}),0,0,.17);
 sets.wal.up=(n,u,c)=>{const t=talk(u,c,'c9'),z=u>c.h9-.25;m.g.position.z=mx(-7,-3.6,io((u-.2)/1.8));m.m.scale.y=t?.5+t*1.6:.35;m.m.scale.x=t?1:2;m.b.rotation.z=sin(u*2)*.05;m.b.rotation.x=.16;m.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*mx(.2,1.15,io((u-1)/1)));h.g.rotation.y=z?0:PI;h.set({y:u<.3?(1-eo(u/.3))*5:0,m:z?.75:0,eye:1.35,br:1.5,L:z?[-.2,-2.5]:[0,-.2],R:z?[-.2,2.5]:[0,.2],hz:z?sin(u*50)*.04:0});lamp.intensity=95;lamp.position.set(0,8,8);
  if(z)shot([0,3.4,9.8],[0,2.5,0]);else{const p=io(u/2.4);shot(lerp([2.6,7.4,17.5],[1.4,6.6,14.6],p),lerp([0,3.4,-2],[0,3.9,-3],p))}}}
// 9 まとめ
{const g=S('out');city(g);const B=G(g,0,0,-6);bx(B,11.4,10.6,.8,'#3a4058',0,9.6,0);[-4,4].forEach(x=>cy(B,.35,.45,5,'#3a4058',x,2.4,0,8));
 const rows=[['映画館','約500円おトク'],['博物館','会員校は無料'],['音楽サブスク','月500円おトク'],['JRの乗車券','2割引']];pl(B,10.8,10,tex(1080,1000,x=>{x.fillStyle='#fff';x.fillRect(0,0,1080,1000);x.fillStyle='#d8342b';x.fillRect(0,0,1080,150);txt(x,'縮まないための学割',540,80,88,'#fff');rows.forEach(([a,b],i)=>{const y=245+i*172;x.fillStyle=i%2?'#fff':'#fff4cf';x.fillRect(0,y-80,1080,166);txt(x,a,50,y-26,64,'#14142a','"Dela Gothic One"','left');txt(x,b,1030,y+40,72,'#d8342b','"Dela Gothic One"','right')});x.fillStyle='#ffdf2e';x.fillRect(0,860,1080,140);txt(x,'保存して、使う前に見る',540,932,74,'#14142a')}),0,9.6,.45);
 const bo=bx(g,5.6,1.4,2.4,'#c98f4a',0,.7,14),ca=mascot(g,1.05);ca.g.position.set(-.55,1.4,14);const h=person(g,{s:.36});h.g.position.set(1.75,1.4,14.4);const shoe=G(g,7.4,0,2);
 sets.out.up=(n,u,c)=>{ca.b.rotation.z=0;ca.m.scale.y=.35;ca.m.scale.x=1.8;ca.ar[0].rotation.z=-2.3+sin(u*9)*.25;ca.ar[1].rotation.z=2.3-sin(u*9)*.25;h.set({R:[0,2.7+sin(u*12)*.3],L:[0,-.2],m:.3,y:abs(sin(u*6))*.3,eye:1.05});shot([0,4.2,30-u*.15],[0,7.2,-6])}}
const SKY={hook:'#7cc8ff',rule:'#ffe27a',cine:'#2a1224',muse:'#efe6d2',subs:'#6a5ca8',stat:'#a9d4ea',big:'#7cc8ff',desk:'#a6dcf2',wal:'#1c0f08',out:'#7cc8ff'};
const LT={cine:[1.6,2.2,'#ffd9b0'],subs:[1.7,2.2,'#ffd9e8'],wal:[.75,.3,'#ffcf9a']};
const RG={hook:[24,0],rule:[13,0],cine:[13,-1],muse:[13,-1],subs:[13,0],stat:[16,0],big:[62,-26],desk:[27,-4],wal:[14,0],out:[34,0]};
const pill=(a,v,b)=>`<span>${a}<i>${v}</i>${b}</span>`;
const NOTE={cine:'※料金の一例。差額は劇場によって変わります',muse:'※東京国立博物館の平常展。キャンパスメンバーズ会員校の学生が対象',subs:'※Spotify Standard 月1,080円と Student 月580円を1年比べた例（2026年12月）',stat:'※片道1万円の乗車券を往復した例。101km以上が対象、特急券は対象外',out:'声：VOICEVOX（雀松朱司・玄野武宏・麒ヶ島宗麟・黒沢冴白・春日部つむぎ・白上虎太郎）'};
window.DUR=TL.dur;
window.render=t=>{const i=TL.scenes.findLastIndex(s=>t>=s[1]-1e-6),[n,s,e,c]=TL.scenes[i],u=t-s;for(const q in sets)sets[q].visible=q==n;W.background=new T.Color(SKY[n]);W.fog=n=='big'||n=='out'?new T.Fog(SKY[n],80,200):n=='hook'?new T.Fog(SKY[n],60,260):null;lamp.intensity=0;
 const L=LT[n]||[1.9,2.6,'#fff2d8'];hemi.intensity=L[0];sun.intensity=L[1];sun.color.set(L[2]);const[w,cz]=RG[n];sun.position.set(14,n=='big'?60:30,cz+(n=='big'?45:20));sun.target.position.set(0,0,cz);const sc=sun.shadow.camera;sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.far=170;sc.updateProjectionMatrix();
 sets[n].up(n,u,c);R.render(W,cam);
 let hh=null,ti='';if(n=='hook')ti='もしも学割を<br><b>忘れた分だけ</b><br><b>縮んだら？</b>';if(n=='out')ti='あなたは今<b>何cm？</b>';
 if(n=='rule')hh=170-[1.35,1.75,2.1,2.4].filter(a=>u>a).length*0;if(n=='cine')hh=mx(170,165,eo((u-c.n3e+.35)/.2));if(n=='muse')hh=mx(165,155,eo((u-c.n4e+.45)/.2));if(n=='subs')hh=mx(155,95,min(1,cl((u-.5)/3)));if(n=='stat')hh=mx(95,55,eo((u-c.n6e+.5)/.25));if(n=='desk'||n=='wal')hh=3;
 let pi=hh==null?'':n=='rule'?pill('100円の損 ＝','−1','cm'):pill('身長',round(hh),'cm');if(n=='big')pi=pill('友だちの身長',round(mx(1,32,io(u/1.1))),'m');
 $('ti').innerHTML=ti;$('ti').style.transform=n=='hook'?`scale(${1+.04*(1-eo(u/.25))})`:`scale(${bk(u/.3)})`;$('pi').innerHTML=pi;$('pi').style.transform=`scale(${bk((u+.08)/.25)})`;
 const cp=TL.caps.find(q=>t>=q[0]&&t<q[1]),col=cp&&({h:'#ffe45c',g:'#ffb27a',e:'#8fe0ff',f:'#ffb3dc',c:'#9dffc4',m:'#ff8a7a'}[cp[3]]||'#fff');$('ca').innerHTML=cp&&n!='hook'&&n!='out'?`<div class=ol style="color:${col};transform:scale(${bk((t-cp[0]+.05)/.14)})">${cp[2]}</div>`:'';
 $('no').textContent=NOTE[n]||'';$('no').style.fontSize=(NOTE[n]||'').length>38?'25px':'30px';$('fl').style.opacity=i?.55*(1-cl(u/.1)):0};
render(0);window.ok=1;
