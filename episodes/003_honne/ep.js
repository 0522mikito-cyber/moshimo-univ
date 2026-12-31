import {T,TL,$,R,W,cam,hemi,sun,rnd,sin,cos,PI,max,min,abs,floor,round,cl,eo,io,mx,bk,M,add,bx,cy,sp,G,tex,txt,pl,sign,person,mascot,crowd,city,SH,HA} from './lib.js';
const sets={},S=n=>sets[n]=G(W),talk=(u,c,k)=>u>=c[k]&&u<c[k+'e']?.15+.75*abs(sin(u*14)):0;
const shot=(a,b)=>{cam.position.set(...a);cam.lookAt(...b)},lerp=(a,b,p)=>a.map((x,i)=>mx(x,b[i],p));
const F='"Dela Gothic One"',INK='#14142a',RED='#d8342b',YEL='#ffdf2e';
// 枠に収まる大きさで文字を書く
const fit=(x,s,X,Y,w,z,c)=>{x.font=`400 ${z}px ${F}`;const m=x.measureText(s).width;txt(x,s,X,Y,m>w?z*w/m:z,c)};
// 裏返る求人票。turn(p): 0=たてまえ 1=本音
function poster(p,w,h,a,b,x,y,z,ttl='バイト募集'){const g=G(p,x,y,z);bx(g,w+.18,h+.18,.12,'#7a4a2a',0,0,0);
 const face=(L,honne)=>tex(w*150|0,h*150|0,(k,W1,H1)=>{k.fillStyle=honne?'#fff':YEL;k.fillRect(0,0,W1,H1);const hd=H1*.24;k.fillStyle=honne?RED:'#2450d8';k.fillRect(0,0,W1,hd);fit(k,honne?'本音':ttl,W1/2,hd*.54,W1*.8,hd*.72,'#fff');L.forEach((s,i)=>fit(k,s,W1/2,hd+(H1-hd)*(i+.5)/L.length+4,W1*.9,(H1-hd)/L.length*.78,honne?RED:INK))});
 pl(g,w,h,face(a,0),0,0,.075);const q=pl(g,w,h,face(b,1),0,0,-.075);q.rotation.y=PI;
 g.turn=k=>{g.rotation.y=PI*eo(k);g.scale.setScalar(1+.12*sin(PI*cl(k)))};return g}
const badge=(P,s='研修中')=>pl(P.b,.62,.3,tex(248,120,(k,a,b)=>{k.fillStyle=YEL;k.fillRect(0,0,a,b);k.strokeStyle=RED;k.lineWidth=12;k.strokeRect(6,6,a-12,b-12);txt(k,s,a/2,b/2+3,62,RED)}),0,1.62,.53);
const boss=(p,o={})=>person(p,{shirt:'#2fbf87',apron:'#1f7a55',side:1,hair:'none',glass:1,...o});
// 0 求人の壁
{const g=S('hook');city(g).position.z=-8;bx(g,10.6,7.6,.4,'#c99a6a',0,5.3,-1.2);[-4.6,4.6].forEach(x=>cy(g,.2,.2,3,'#7a4a2a',x,1.2,-1.2));
 const P=[[['カンタンな','仕事'],['説明書','200枚']],[['残業','ほぼなし'],['「ほぼ」に','注目']],[['すぐ','慣れます'],['3年で','慣れます']],[['明るい','職場'],['照明が','明るい']]].map(([a,b],i)=>poster(g,4.7,3.3,a,b,i%2?2.55:-2.55,i<2?7.1:3.5,-.8));
 const h=person(g);h.g.position.set(-1.3,0,4);h.g.scale.setScalar(.8);const m=mascot(g,.8);m.g.position.set(1.4,0,4);
 sets.hook.up=(n,u,c)=>{P.forEach((p,i)=>p.turn((u-1.35-i*.38)/.35));const z=u>1.4;h.g.rotation.y=z?PI*.12:PI*.12;h.set({L:z?[-.2,-2.4+sin(u*20)*.2]:[0,-.2],R:z?[-.2,2.4-sin(u*20)*.2]:[-1.4,.3],m:z?.8:.3,br:z?1.4:.5,eye:z?1.3:1,y:z?abs(sin(u*9))*.2:0,hz:sin(u*4)*.06});m.b.rotation.z=sin(u*8)*.08;m.m.scale.y=z?1.6:.5;m.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*(z?2:.4));const p=io(u/3);shot(lerp([.4,4.9,20.2],[0,4.9,19.2],p),[0,6.1,0])}}
// 1 ルール
{const g=S('rule');bx(g,60,1,40,'#ffd23d',0,-.5,0,0);bx(g,60,40,.5,'#ffe27a',0,10,-6,0);const p=poster(g,5.2,3.4,['高収入！','楽しい！'],['ふつう！','つかれる！'],0,5,-1.5);
 const st=G(g);cy(st,.75,.95,1.5,RED,0,.75,0,16);sp(st,.62,RED,0,1.9,0,2);cy(st,1.05,1.05,.25,INK,0,-.1,0,16);st.rotation.x=PI/2;
 const h=person(g);h.g.position.set(-1.9,0,.8);const m=mascot(g,.9);m.g.position.set(1.8,0,.8);
 sets.rule.up=(n,u,c)=>{const hit=u>1.75;p.turn((u-2.1)/.4);p.position.x=hit&&u<2.1?sin(u*90)*.08:0;st.visible=u>.9;const k=u<1.75?1-cl((u-1.35)/.4)**3:cl((u-1.95)/.35);st.position.set(mx(0,3.4,u>1.95?k:0),5,mx(-1.1,4.5,k));if(u>2.35)st.visible=false;
  h.g.rotation.y=.45;h.set({hx:-.25,br:hit?1.4:.4,m:hit?.8:.1,eye:hit?1.25:1,L:hit?[-.3,-1.6]:[0,-.15],R:hit?[-.3,1.6]:[0,.15]});m.b.rotation.z=sin(u*6)*.06;m.m.scale.y=hit?1.4:.4;const q=io(u/3);shot([mx(-1.2,.3,q),4.2,mx(15.5,14,q)],[0,3.3,0])}}
// 2 店長の実家
{const g=S('home');bx(g,40,1,30,'#b9b96a',0,-.5,0,0);for(let i=0;i<9;i++)bx(g,.1,.03,30,'#5f6b3a',-12+i*3,.01,0,0);bx(g,40,16,.5,'#ead9b8',0,8,-6,0);[-4.6,4.6].forEach(x=>{bx(g,3.4,7,.2,'#fffbea',x,3.5,-5.6);for(let i=0;i<4;i++)bx(g,.1,7,.1,'#7a4a2a',x-1.6+i*1.06,3.5,-5.45);for(let i=0;i<5;i++)bx(g,3.3,.1,.1,'#7a4a2a',x,.3+i*1.7,-5.45)});
 const p=poster(g,4.8,2.9,['アットホームな','職場'],['店長の','実家'],0,6.3,-4.5);
 bx(g,3.9,.3,2.7,'#8a5a34',0,1.25,-.9);bx(g,4.4,1,3.2,'#e8663a',0,.55,-.9);const re=G(g,.75,1.4,-.7);bx(re,1.1,.55,.8,'#5a6278',0,.28,0);bx(re,.9,.5,.12,'#9dffc4',0,.8,-.25);[-1.2,-.85,-1].forEach((x,i)=>sp(g,.2,'#ff9a2e',x+.4,1.55+(i==2?.26:0),-.6));
 const b=boss(g);b.g.position.set(-.55,.1,-2.9);const f=person(g,{shirt:'#ff8fc0',hair:'#8a5a34',long:1,pants:'#f4f4f8',s:.9});f.g.position.set(1.6,0,-2.8);bx(f.b,.7,.12,.5,'#fff',.0,2.98,.1);
 const h=person(g,{apron:RED});h.g.position.set(-2.15,0,.9);
 sets.home.up=(n,u,c)=>{const z=u>c.n3b,y=u>c.f3-.15,t=talk(u,c,'f3');p.visible=!y;h.g.visible=!y;p.turn((u-c.n3b+.2)/.4);b.set({L:[-1,.2],R:[-1,-.2],eye:.5,m:.3,hz:sin(u*2)*.08});f.g.position.x=mx(6,1.7,io((u-c.n3b)/1));f.set({walk:u>c.n3b&&u<c.n3b+1?u*14:null,m:t||.2,R:y?[0,2.6+sin(u*12)*.3]:[0,.15],eye:1.1});
  h.g.rotation.y=y?.5:.7;h.set({br:z?1.4:.4,m:z?.5:.1,eye:z?1.25:1,hz:z?.12:0,hx:u<c.n3b+.8?-.2:0});if(y)shot([.5,3.7,mx(8.6,7.8,cl((u-c.f3)/1.4))],[.1,2.3,-1.6]);else{const q=io(u/3.4);shot(lerp([.6,4.6,14.6],[0,4.4,13.6],q),[0,3.9,-2])}}}
// 3 全員未経験
{const g=S('novi');bx(g,40,1,30,'#d9dde8',0,-.5,0,0);bx(g,40,16,.5,'#8fc9d8',0,8,-6,0);bx(g,40,.6,.6,RED,0,.3,-5.6);const p=poster(g,4.8,2.9,['未経験','歓迎'],['全員','未経験'],0,6.4,-4.5);
 bx(g,7,1.5,1.4,'#fff',0,.75,1.2);bx(g,7.2,.15,1.6,'#c98f4a',0,1.55,1.2);const re=G(g,-.02,1.62,1.2);bx(re,1,.5,.8,'#5a6278',0,.25,0);bx(re,.8,.5,.1,'#9dffc4',0,.75,-.2);
 const ps=[['#2a2438',-2.5,'#ffc72e'],['#8a5a34',-.85,'#3f8cff'],['#5a3a28',.8,'#ff8fc0']].map(([hr,x,sh],i)=>{const q=person(g,{hair:hr,shirt:sh,long:i==2,apron:'#1f7a55'});q.g.position.set(x,.5,-.5-(i%2)*.5);badge(q);return q});const b=boss(g);b.g.position.set(2.5,.5,-.5);badge(b);
 const bo=[...Array(7)].map((_,i)=>bx(g,.6,.5,.6,SH[i],0,0,0));
 sets.novi.up=(n,u,c)=>{const z=u>c.n4b,y=u>c.g4-.2;p.visible=!y;p.turn((u-c.n4b+.2)/.4);ps.forEach((q,i)=>q.set({m:z?.4+.4*abs(sin(u*7+i)):.15,L:z?[-1.6+sin(u*13+i)*.7,-.5]:[0,-.15],R:z?[-1.6-sin(u*13+i)*.7,.5]:[0,.15],br:z?1.3:.3,eye:z?1.25:1,hy:z?sin(u*6+i*2)*.7:0}));b.set({m:talk(u,c,'g4')||.1,R:y?[-.3,2.5]:[0,.15],eye:1.1,br:y?1:.3,hz:y?sin(u*6)*.08:0});
  bo.forEach((q,i)=>{const w=((u*.7+i/7)%1);q.visible=z&&!y;q.position.set(-3+i*1+sin(i)*.4,1.8+sin(w*PI)*2.6,.5);q.rotation.set(w*6,w*4,0)});
  if(y)shot([2.2,3.4,mx(7.2,6.4,cl((u-c.g4)/1.2))],[2.3,2.35,-.5]);else{const q=io(u/3.4);shot(lerp([-.5,4.6,15],[0,4.4,14.2],q),[0,3.9,-1])}}}
// 4 シフト自由
const beach=G(W);
{const g=S('shif');bx(g,40,1,30,'#c9ced8',0,-.5,0,0);bx(g,40,16,.5,'#5a6aa8',0,8,-6,0);const p=poster(g,4.8,2.9,['シフト','自由'],['自由なのは','店長だけ'],0,6.6,-4.5);
 pl(g,6.2,2.5,tex(1240,500,x=>{x.fillStyle='#fff';x.fillRect(0,0,1240,500);x.fillStyle=INK;x.fillRect(0,0,1240,120);[...'月火水木金土日'].forEach((d,i)=>{const X=290+i*145;txt(x,d,X,64,74,'#fff');x.fillStyle='#ffe45c';x.fillRect(X-64,135,128,165);txt(x,'出',X,222,96,RED);x.fillStyle='#bfefff';x.fillRect(X-64,318,128,165);txt(x,'休',X,404,96,'#2450d8')});txt(x,'きみ',112,222,74,INK);txt(x,'店長',112,404,74,INK)}),0,3.92,-4.4);
 const h=person(g,{apron:RED});h.g.position.set(0,0,1.5);const it=[0,1,2,3].map(i=>{const q=G(g);if(i==0){cy(q,.05,.05,1.9,'#c98f4a',0,.7,0,6);bx(q,.8,.25,.3,YEL,0,-.3,0)}else bx(q,.7,.6,.6,SH[i],0,0,0);return q});
 const B=beach;bx(B,90,1,40,'#ffe2a0',0,-.5,8,0);bx(B,200,.6,120,'#22b8d8',0,-.42,-72,0);sp(B,4,new T.MeshBasicMaterial({color:'#fff3b0'}),10,24,-70,2);
 const pa=G(B,-1.9,0,-1.2);cy(pa,.09,.09,6,'#fff',0,3,0);for(let i=0;i<8;i++){const q=add(pa,new T.ConeGeometry(3,1.3,3,1,false,i*PI/4,PI/4),i%2?RED:'#fff',0,6,0);q.material=new T.MeshLambertMaterial({color:i%2?RED:'#fff',side:2})}
 const pm=G(B,5.2,0,-7);for(let i=0;i<7;i++)cy(pm,.35,.42,1.3,'#9a6a3a',sin(i*.25)*.9,.6+i*1.2,0,7);for(let i=0;i<7;i++){const l=G(pm,.95,8.7,0);l.rotation.y=i*PI*2/7;bx(l,3.2,.12,.8,'#2f9e55',1.5,-.35,0).rotation.z=-.4}
 const b=boss(B,{shirt:'#ff6b57',apron:null,happi:0,pants:'#2fc4d6',glass:0});b.g.position.set(.3,0,0);[-1,1].forEach(q=>bx(b.h,.42,.28,.1,INK,q*.24,.55,.64));bx(b.h,.3,.06,.1,INK,0,.6,.64);const dr=G(b.ar[0],0,-.95,.15);cy(dr,.22,.16,.55,'#ff9a2e',0,0,0,10);cy(dr,.03,.03,.7,'#fff',.08,.4,0,5);
 sets.shif.up=(n,u,c)=>{const z=u>c.n5b,y=u>c.e5-.25;beach.visible=y;g.visible=!y;p.turn((u-c.n5b+.2)/.4);
  h.set({L:z?[-1.6+sin(u*16)*.8,-.6]:[0,-.2],R:z?[-1.6-sin(u*16)*.8,.6]:[0,.2],hy:z?sin(u*11)*.6:0,br:z?1.4:.4,m:z?.6:.15,eye:z?1.25:1,y:z?abs(sin(u*10))*.15:0});
  it.forEach((q,i)=>{const a=u*5+i*PI/2;q.visible=z;q.position.set(cos(a)*1.9,1.9+sin(a*1.5)*.5,.4+sin(a)*1.1);q.rotation.z=sin(a)*.5});
  if(y){const t=talk(u,c,'e5');b.set({m:t||.35,L:[-1.3,-.35],R:[0,2.6+sin(u*10)*.35],hz:sin(u*5)*.1,br:.8});W.background=new T.Color('#7cd8ff');shot([mx(1.2,.2,cl((u-c.e5)/1.8)),3,9.4],[.2,2.9,0])}else{const q=io(u/3.6);shot(lerp([.9,4.6,14.4],[0,4.4,13],q),[0,3.9,-1])}}}
// 5 笑うしかない
{const g=S('smil');bx(g,60,1,70,'#f0c9a0',0,-.5,-10,0);bx(g,60,24,.5,'#e87a5a',0,12,-34,0);const p=poster(g,4.8,2.9,['笑顔の絶えない','職場'],['もう','笑うしかない'],0,6.5,-3);
 const C=crowd(g,70,0),P=[...Array(70)].map((_,i)=>[(i%7-3)*1.5+(rnd()-.5)*.5,-3.4-floor(i/7)*1.9,rnd()]);
 bx(g,8,1.3,1.2,'#fff',0,.65,.2);bx(g,8.2,.15,1.4,RED,0,1.35,.2);const ps=[-2,0,2].map((x,i)=>{const q=person(g,{apron:RED,...(i==1?{}:{shirt:SH[i+1],hair:HA[i+1],long:i==2})});q.g.position.set(x,0,1.9);return q});
 const tr=ps.map((_,i)=>[0,1].map(()=>sp(g,.13,'#6fd0ff',0,0,0,1)));
 sets.smil.up=(n,u,c)=>{const z=u>c.n6b,y=u>c.h6-.15;p.visible=!y;p.turn((u-c.n6b+.2)/.4);P.forEach(([x,Z,r],i)=>C.at(i,{x,z:Z,up:z?1:0,y:z?abs(sin(u*7+r*6))*.3:0}));C.done();
  ps.forEach((q,i)=>{q.set({m:z?.55+.45*abs(sin(u*12+i)):.45,eye:z?1.4:.5,br:z?1.6:.4,hz:sin(u*(z?14:3)+i)*(z?.09:.08),L:z?[-.2,-.5]:[0,-.3],R:z?[-.2,.5]:[0,.3],y:z?abs(sin(u*14+i))*.07:0});tr[i].forEach((s,k)=>{const w=(u*1.3+k*.5+i*.2)%1;s.visible=z;s.position.set(q.g.position.x+(k?1:-1)*(.62+w*.3),3-w*1.3,2.4)})});
  if(y)shot([0,3.1,mx(7.2,6.2,cl((u-c.h6)/1.2))],[0,2.45,1.9]);else{const q=io(u/3.4);shot(lerp([-.9,5,16.4],[0,4.8,15],q),[0,4,0])}}}
// 6 履歴書
{const g=S('resu');bx(g,80,80,.5,'#2a3a6a',0,0,-6,0);const p=G(g,0,0,0);bx(p,6.6,8.3,.15,'#fff',0,0,0);
 pl(p,6.4,8.1,tex(960,1215,x=>{x.fillStyle='#fffdf4';x.fillRect(0,0,960,1215);txt(x,'履 歴 書',330,90,104,INK);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(680,30,240,290);['志望動機','長所','特技'].forEach((s,i)=>{const y=350+i*285;x.strokeRect(30,y,900,265);txt(x,s,60,y+48,52,'#2450d8',F,'left')});txt(x,'もしも大学 3年',330,230,58,INK)}),0,0,.09);
 const ph=person(p,{s:.5});ph.g.position.set(2.13,2.1,.12);ph.g.scale.set(.5,.5,.12);ph.lg.forEach(l=>l.visible=false);ph.g.position.y=1.6;p.scale.setScalar(.82);
 const rs=[['お店の理念に共感','家から近い'],['責任感が強い','まかないを残さない'],['早起き','二度寝']].map(([a,b],i)=>{const q=G(p,0,-(i*285+350+165-607)*8.1/1215,.3);const f=(s,k)=>tex(860,170,(x,w,h)=>{x.fillStyle=k?RED:'#e4e8f4';x.fillRect(0,0,w,h);fit(x,s,w/2,h/2+4,w*.93,100,k?'#fff':INK)});bx(q,5.76,1.16,.08,'#fff',0,0,0);pl(q,5.72,1.13,f(a,0),0,0,.05);const r=pl(q,5.72,1.13,f(b,1),0,0,-.05);r.rotation.x=PI;return q});
 sets.resu.up=(n,u,c)=>{rs.forEach((q,i)=>{const k=(u-.95-i*.35)/.35;q.rotation.x=PI*eo(k);q.position.z=.3+sin(PI*cl(k))*.8});p.rotation.y=mx(-.35,.04,eo(u/.8));p.rotation.z=mx(.12,-.02,eo(u/.8));p.position.y=mx(-9,.32,eo(u/.45));shot([0,0,mx(16.2,15.2,cl(u/2.6))],[0,-.1,0])}}
// 7 面接
{const g=S('intv');bx(g,40,1,30,'#a87a52',0,-.5,0,0);bx(g,40,16,.5,'#cfe0d2',0,8,-6,0);sign(g,4,1.3,[['面接中',96,'#fff']],'#2450d8','#fff',0,5.7,-5.6).name='mk';[-4.6,4.6].forEach(x=>{bx(g,1.8,5,1,'#7a5238',x,2.5,-5);for(let i=0;i<9;i++)bx(g,.34,1,.7,SH[i%8],x-.6+(i%3)*.5,1.2+floor(i/3)*1.5,-4.4)});
 bx(g,2.2,.18,2.4,'#fff',0,1.5,0);[-.9,.9].forEach(x=>bx(g,.15,1.4,.15,'#5a6278',x,.7,.9));bx(g,.7,.03,.9,'#fffdf4',-.2,1.62,.2);const h=person(g),b=boss(g);h.g.position.set(-2,.1,0);h.g.rotation.y=.75;b.g.position.set(2,.1,0);b.g.rotation.y=-.75;
 const pay=G(g,0,0,0);sets.intv.up=(n,u,c)=>{const e1=u>c.h8e&&u<c.g9-.05,e2=u>c.h9e;h.set({m:talk(u,c,'h8')||talk(u,c,'h9')||.08,eye:1.1,br:.6,L:[-.4,.1],R:[-.4,-.1]});b.set({m:talk(u,c,'g8')||talk(u,c,'g9')||.05,br:e1||e2?1.6:.1,eye:e1||e2?1.4:1,hz:e1||e2?.12:0,L:[-.9,.15],R:[-.9,-.15],an:u<c.g8e?.2:0});
  const A=u>=c.h8-.12&&u<c.h8e+.02||u>=c.h9-.12&&u<c.h9e+.02,Bx=e1||e2;g.getObjectByName('mk').visible=!A&&!Bx;if(A)shot([.2,3.2,5.6],[-1.75,2.5,0]);else if(Bx)shot([-.2,3.2,5.4],[1.75,2.5,0]);else shot([0,3.7,mx(11.6,10.8,cl(u/5))],[0,3,0])}}
// 8 採用
{const g=S('hire');bx(g,60,1,40,'#ffd23d',0,-.5,0,0);bx(g,60,40,.5,'#ff8a5a',0,10,-7,0);const ry=G(g,0,5,-6.6);for(let i=0;i<12;i++){const q=G(ry);q.rotation.z=i*PI/6;const m=add(q,new T.ConeGeometry(2,22,3),'#ffc72e',0,11,0,0);m.scale.z=.01;m.rotation.x=PI}
 sign(g,5.4,2.4,[['採用！',165,RED]],'#fff',RED,0,6,-3);const h=person(g),b=boss(g),m=mascot(g,.62);h.g.position.set(-.3,0,0);b.g.position.set(1.75,0,-.3);m.g.position.set(-2.1,0,.4);const cf=[...Array(70)].map((_,i)=>[bx(g,.22,.22,.03,SH[i%8],0,0,0,0),(rnd()-.5)*9,rnd(),rnd()]);
 sets.hire.up=(n,u,c)=>{ry.rotation.z=u*.4;const j=u>c.h10-.1;h.set({L:j?[0,-2.7]:[0,-.3],R:j?[0,2.7]:[0,.3],m:talk(u,c,'h10')||(j?.7:.3),y:j?abs(sin(u*11))*.6:0,eye:1.25,br:1.3});b.set({R:[-1.2,.6],L:[0,-.2],m:talk(u,c,'g10')||.3,br:.8});m.b.rotation.z=sin(u*12)*.12;m.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.3);cf.forEach(([q,x,r,s])=>{q.position.set(x+sin(u*3+r*9)*.3,9-((u*3.4+r*9)%9),-1+s*3);q.rotation.set(u*6+r*9,u*4,0)});shot([0,3.8,mx(13.4,12.4,cl(u/1.7))],[0,3.5,0])}}
// 9 採用理由
{const g=S('why');bx(g,60,1,40,'#7a86a8',0,-.5,0,0);bx(g,60,40,.5,'#8f9cc0',0,10,-7,0);const p=poster(g,5.2,3.2,['採用理由','人柄がいい！'],['採用理由','応募が1人だけ'],0,5.6,-2.5,'採用通知');
 const h=person(g);h.g.position.set(-1.2,0,.6);const m=mascot(g,.95);m.g.position.set(1.45,.8,.7);const bxs=bx(g,1.9,.8,1.2,'#c98f4a',1.45,.4,.7);const lf=G(g);bx(lf,.4,.03,.3,'#c98f4a',0,0,0);
 sets.why.up=(n,u,c)=>{const z=u>c.n10e-.35,y=u>c.c10-.15,e=u>c.h11-.35,t=talk(u,c,'c10');p.visible=m.g.visible=bxs.visible=!e;p.turn((u-c.n10e+.35)/.4);h.g.rotation.y=e?0:y?.6:.35;h.set({hx:e?.28:y?0:-.25,L:e?[.1,-.05]:z?[-.1,-.4]:[0,-2.6],R:e?[.1,.05]:z?[-.1,.4]:[0,2.6],m:talk(u,c,'h11')*.6||(z?.4:.6),eye:e?.55:1.2,br:e?-.4:1.2,lean:e?.12:0});m.m.scale.y=t?.5+t*1.6:.35;m.m.scale.x=t?1:1.8;m.b.rotation.z=sin(u*4)*.05;m.ar[0].rotation.z=y?-1.3+sin(u*8)*.3:-.3;m.ar[1].rotation.z=.3;
  lf.visible=e;const w=u-c.h11+.35;lf.position.set(3-w*2.6,3.2+sin(w*5)*.3-w*.6,1.6);lf.rotation.z=w*4;
  if(e)shot([-1,2.9,mx(7,6,cl(w/1.8))],[-1,2.35,.6]);else if(y)shot([.2,4.2,mx(13.2,12.6,cl((u-c.c10)/2))],[0,3.7,0]);else{const q=io(u/2.4);shot(lerp([.9,4.4,14.4],[0,4.2,13.2],q),[0,3.7,0])}}}
// 10 まとめ
{const g=S('out');city(g);const B=G(g,0,0,-6);bx(B,11.4,10.6,.8,'#3a4058',0,9.6,0);[-4,4].forEach(x=>cy(B,.35,.45,5,'#3a4058',x,2.4,0,8));
 const rows=[['アットホーム','店長の実家'],['未経験歓迎','全員、未経験'],['シフト自由','自由なのは店長'],['笑顔が絶えない','笑うしかない']];pl(B,10.8,10,tex(1080,1000,x=>{x.fillStyle='#fff';x.fillRect(0,0,1080,1000);x.fillStyle=RED;x.fillRect(0,0,1080,150);txt(x,'求人ことば 本音辞典',540,80,86,'#fff');rows.forEach(([a,b],i)=>{const y=245+i*172;x.fillStyle=i%2?'#fff':'#fff4cf';x.fillRect(0,y-80,1080,166);txt(x,a,50,y-30,58,INK,F,'left');txt(x,'→ '+b,1030,y+38,72,RED,F,'right')});x.fillStyle=YEL;x.fillRect(0,860,1080,140);txt(x,'続きはコメントで募集中',540,932,74,INK)}),0,9.6,.45);
 bx(g,5.6,1.4,2.4,'#c98f4a',0,.7,14);const ca=mascot(g,1.05);ca.g.position.set(-.55,1.4,14);const h=person(g,{s:.36,apron:RED});h.g.position.set(1.75,1.4,14.4);
 sets.out.up=(n,u,c)=>{ca.m.scale.y=.35;ca.m.scale.x=1.8;ca.ar[0].rotation.z=-2.3+sin(u*9)*.25;ca.ar[1].rotation.z=2.3-sin(u*9)*.25;h.set({R:[0,2.7+sin(u*12)*.3],L:[0,-.2],m:.3,y:abs(sin(u*6))*.3,eye:1.05});shot([0,4.2,30-u*.15],[0,7.2,-6])}}
const SKY={hook:'#7cc8ff',rule:'#ffe27a',home:'#ead9b8',novi:'#8fc9d8',shif:'#5a6aa8',smil:'#e87a5a',resu:'#2a3a6a',intv:'#cfe0d2',hire:'#ff8a5a',why:'#8f9cc0',out:'#7cc8ff'};
const RG={hook:[20,0],rule:[13,0],home:[13,-1],novi:[13,-1],shif:[13,0],smil:[22,-8],resu:[13,0],intv:[13,0],hire:[13,0],why:[13,0],out:[34,0]};
const pill=(a,v,b)=>`<span>${a}<i>${v}</i>${b}</span>`;
const NOTE={rule:'※お話はすべて想像です',out:'声：VOICEVOX（雀松朱司・玄野武宏・麒ヶ島宗麟・黒沢冴白・春日部つむぎ・白上虎太郎）'};
// 画面に出し続ける数字「本音度」[場面の前, 後, 切り替わる声]
const PC={rule:[0,10],home:[10,30,'n3b'],novi:[30,50,'n4b'],shif:[50,70,'n5b'],smil:[70,90,'n6b'],resu:[90,100],intv:[100,100],hire:[100,100]};
window.DUR=TL.dur;
window.render=t=>{const i=TL.scenes.findLastIndex(s=>t>=s[1]-1e-6),[n,s,e,c]=TL.scenes[i],u=t-s;for(const q in sets)sets[q].visible=q==n;beach.visible=false;W.background=new T.Color(SKY[n]);W.fog=n=='out'?new T.Fog(SKY[n],80,200):n=='hook'?new T.Fog(SKY[n],60,260):null;
 hemi.intensity=1.9;sun.intensity=2.4;sun.color.set('#fff2d8');const[w,cz]=RG[n];sun.position.set(8,30,cz+24);sun.target.position.set(0,0,cz);const sc=sun.shadow.camera;sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.far=170;sc.updateProjectionMatrix();
 sets[n].up(n,u,c);R.render(W,cam);
 const ti=n=='hook'?'もしもバイトの<br>求人が<b>全部</b><br><b>本音だったら？</b>':n=='out'?'志望動機の<b>本音は？</b>':'';let pi='';
 if(PC[n]){const[a,b,k]=PC[n],t0=n=='rule'?2.1:n=='resu'?1:k?c[k]-.2:0;pi=pill('本音度',round(mx(a,b,eo((u-t0)/.6))),'%')}else if(n=='why')pi=u>c.n10e-.35?pill('応募者','1','人'):pill('本音度','100','%');
 $('ti').innerHTML=ti;$('ti').style.transform=n=='hook'?`scale(${1+.04*(1-eo(u/.25))})`:`scale(${bk(u/.3)})`;$('ti').style.fontSize=n=='out'?'92px':'';$('pi').innerHTML=pi;$('pi').style.transform=`scale(${bk((u+.08)/.25)})`;
 const cp=TL.caps.findLast(q=>t>=q[0]&&t<q[1]),col=cp&&({h:'#ffe45c',g:'#ffb27a',e:'#ffb27a',f:'#ffb3dc',c:'#9dffc4'}[cp[3]]||'#fff');$('ca').innerHTML=cp&&n!='hook'&&n!='out'?`<div class=ol style="color:${col};transform:scale(${bk((t-cp[0]+.05)/.14)})">${cp[2]}</div>`:'';
 $('no').textContent=NOTE[n]||'';$('no').style.fontSize=(NOTE[n]||'').length>38?'25px':'30px';$('fl').style.opacity=i?.55*(1-cl(u/.1)):0};
render(0);window.ok=1;
