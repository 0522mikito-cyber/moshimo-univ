import {T,TL,$,R,W,cam,hemi,sun,rnd,sin,cos,PI,max,min,abs,floor,round,cl,eo,io,mx,bk,M,add,bx,cy,sp,G,tex,txt,pl,sign,person,mascot,crowd,city,SH,HA} from './lib.js';
const sets={},S=n=>sets[n]=G(W),talk=(u,c,k)=>u>=c[k]&&u<c[k+'e']?.15+.75*abs(sin(u*14)):0;
const shot=(a,b)=>{cam.position.set(...a);cam.lookAt(...b)},lerp=(a,b,p)=>a.map((x,i)=>mx(x,b[i],p));
const F='"Dela Gothic One"',INK='#14142a',RED='#d8342b',YEL='#ffdf2e',BLU='#2450d8',GRN='#1f9e6a',GOLD='#ffc72e';
const fit=(x,s,X,Y,w,z,c)=>{x.font=`400 ${z}px ${F}`;const m=x.measureText(s).width;txt(x,s,X,Y,m>w?z*w/m:z,c)};
const room=(g,wall,floor)=>{bx(g,40,1,30,floor,0,-.5,0,0);bx(g,40,18,.5,wall,0,9,-6,0);bx(g,40,.5,.6,'#fff',0,.25,-5.7)};
// 硬貨
const CT=tex(128,128,x=>{x.fillStyle=GOLD;x.fillRect(0,0,128,128);x.strokeStyle='#a86a00';x.lineWidth=9;x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.lineWidth=12;x.beginPath();x.moveTo(40,32);x.lineTo(64,62);x.lineTo(88,32);x.moveTo(64,62);x.lineTo(64,100);x.moveTo(42,68);x.lineTo(86,68);x.moveTo(42,84);x.lineTo(86,84);x.stroke()});
const CM=[M('#e0a010'),new T.MeshBasicMaterial({map:CT}),new T.MeshBasicMaterial({map:CT})];
const coin=(p,r=.3)=>{const q=add(p,new T.CylinderGeometry(r,r,.1,16),'#e0a010',0,0,0);q.material=CM;return q};
// a から b へ弧を描いて飛ぶ硬貨
const stream=(p,n,r=.3)=>{const a=[...Array(n)].map((_,i)=>[coin(p,r),i/n,rnd()-.5,rnd()-.5]);return(u,on,A,B,h=2,sp=.9,sd=.8)=>a.forEach(([m,o,x,y])=>{const w=(u*sp+o)%1;m.visible=!!on;m.position.set(mx(A[0],B[0],w)+x*sd*(sd>2?w*1.6:1),mx(A[1],B[1],w)+sin(w*PI)*h+y*sd,mx(A[2],B[2],w)+x*sd*.5);m.rotation.set(PI/2+sin(u*5+o*9)*.5,u*3+o*9,sin(u*6+o*7)*.7)})};
// 針の時計
function clock(p,r,x,y,z){const g=G(p,x,y,z);pl(g,r*2,r*2,tex(400,400,k=>{k.fillStyle='#fff';k.beginPath();k.arc(200,200,194,0,7);k.fill();k.strokeStyle=INK;k.lineWidth=22;k.beginPath();k.arc(200,200,184,0,7);k.stroke();for(let i=0;i<12;i++){k.save();k.translate(200,200);k.rotate(i*PI/6);k.fillStyle=INK;k.fillRect(-6,-160,12,i%3?18:34);k.restore()}}),0,0,0);
 const hand=(l,w,c,zz)=>{const q=G(g,0,0,zz);bx(q,w,l,.04,c,0,l/2-.08,0,0);return q};const H=hand(r*.5,r*.13,INK,.05),N=hand(r*.78,r*.09,RED,.1);sp(g,r*.09,INK,0,0,.12,1);return{g,set(m){H.rotation.z=-m/720*PI*2;N.rotation.z=-(m%60)/60*PI*2}}}
// 校舎
function campus(g){bx(g,80,1,60,'#d9c9a8',0,-.5,0,0);bx(g,7,.04,40,'#f1e6cc',0,.03,0,0);bx(g,15,10.5,2,'#f2dfc2',0,5.2,-9);bx(g,15.6,.5,2.6,'#b5533a',0,10.6,-9);for(const x of[-5.6,-3.7,3.7,5.6])for(const y of[2.2,4.8,7.4])bx(g,1.2,1.5,.1,'#6fb6e8',x,y,-7.95,0);bx(g,2.6,3.6,.1,'#7a4a30',0,1.8,-7.95);
 for(const s of[-1,1]){bx(g,1,3.4,1,'#b5533a',s*4.2,1.7,-4.5);bx(g,1.2,.3,1.2,'#fff',s*4.2,3.5,-4.5);cy(g,.25,.32,2,'#7a5238',s*6.3,1,-4,6);sp(g,1.6,'#58c274',s*6.3,3.2,-4)}}
// 黄色い車
function taxi(p){const g=G(p);bx(g,5.4,1.15,2.3,'#2fbf87',0,1,0);bx(g,3.2,1.15,2,'#2fbf87',-.1,2.1,0);bx(g,1.35,.85,2.04,'#dff2ff',-.85,2.1,0);bx(g,1.35,.85,2.04,'#dff2ff',.65,2.1,0);sign(g,1.5,.55,[['タクシー',34]],YEL,INK,-.1,3,.3);bx(g,1.5,.55,.5,YEL,-.1,3,0);bx(g,5.42,.2,2.32,'#fff',0,1,0);const wh=[-1.65,1.65].map(x=>[-1,1].map(z=>{const q=G(g,x,.5,z*1.08);const t=cy(q,.52,.52,.3,INK,0,0,0,14);t.rotation.x=PI/2;bx(q,.55,.14,.34,'#fff',0,0,0);return q})).flat();sp(g,.18,'#fff6c8',2.7,1.15,.75,1);return{g,wh}}
// 0 校門へ走る
{const g=S('hook');campus(g);const ck=clock(g,1.75,0,6.45,-7.7);const h=person(g,{s:1.25});h.g.position.set(0,0,2.2);const ca=mascot(g,.62);ca.g.position.set(-2.25,0,2);const st=stream(g,26,.32);
 sets.hook.up=(n,u,c)=>{ck.set(540+u*9);h.g.rotation.y=.06*sin(u*6);h.set({walk:u*17,m:.75,eye:1.4,br:1.5,an:-.3,lean:.12});ca.g.position.y=abs(sin(u*11))*.3;ca.m.scale.y=1.3;ca.ar[0].rotation.z=-2.2+sin(u*16)*.3;ca.ar[1].rotation.z=2.2-sin(u*16)*.3;st(u+.5,1,[.3,2.3,1.5],[2.9,.3,3],2.4,1.1,1.4);shot(lerp([.5,3.9,14.4],[0,3.9,13],io(u/3.1)),[0,4.5,0])}}
// 1 ルール：改札が引く
{const g=S('rule');campus(g);let mi=0;const bd=tex(1000,520,(k,w,h)=>{k.fillStyle=INK;k.fillRect(0,0,w,h);k.strokeStyle=YEL;k.lineWidth=20;k.strokeRect(10,10,w-20,h-20);txt(k,mi+'分 遅刻',w/2,145,130,'#fff');fit(k,'−'+(mi*100)+'円',w/2,350,w*.85,230,RED)});const P=pl(g,5.4,2.8,bd,0,5.55,-1.2);bx(g,5.7,3.1,.3,'#fff',0,5.55,-1.4);[-2.3,2.3].forEach(x=>bx(g,.25,4.2,.25,'#8a8fa8',x,2.1,-1.5));
 const m=G(g,1.75,0,.6);bx(m,1.7,2.2,1.3,'#3f8cff',0,1.1,0);bx(m,1.3,.18,.1,INK,0,1.7,.66);sign(m,1.4,.5,[['遅刻代',44]],'#fff',RED,0,1.05,.67);sp(m,.2,RED,0,2.35,0,1);const h=person(g);h.g.position.set(-1.6,0,.7);const st=stream(g,7,.28);
 sets.rule.up=(n,u,c)=>{const t=1.35,k=u<t?0:min(3,1+floor((u-t)/.75));if(k!=mi){mi=k;bd.redraw()}const f=k?(u-t)%.75:1;P.scale.setScalar(k&&k<4?1+.07*(1-eo(f/.3)):1);m.scale.set(1+.1*(1-eo(f/.3)),1-.1*(1-eo(f/.3)),1);st(u,k,[-1.1,1.5,1.1],[1.75,1.7,1.3],1.1,1.3,.2);h.g.rotation.y=.35;h.set({m:k?.6:.15,eye:k?1.4:1,br:k?1.5:.3,hy:.25,L:[-.2,-.3],R:k?[-1.2,.5+sin(u*20)*.2]:[0,.2]});shot(lerp([-.4,4.3,13.4],[0,4.1,12.4],io(u/3.4)),[0,3.6,0])}}
// 2 布団
{const g=S('bed');room(g,'#a9c8f5','#c98f5a');const ck=clock(g,1.25,-1.7,6.0,-5.5);const wd=G(g);bx(wd,2.7,3,.15,'#fff',1.7,5.6,-5.65);bx(wd,2.3,2.6,.17,'#ffe9a0',1.7,5.6,-5.62,0);bx(wd,.12,2.6,.2,'#fff',1.7,5.6,-5.6);
 bx(g,6,.7,2.6,'#b5653a',0,.6,0);bx(g,5.8,.5,2.5,'#fff',0,1.15,0);bx(g,.3,2.5,2.7,'#8a4a2a',-3.1,1.25,0);const pi=bx(g,1.5,.45,1.9,'#fff',-2,1.55,.1);pi.rotation.z=.1;
 const h=person(g,{s:.95});const H=G(g,.55,2.15,.15);H.add(h.g);h.g.rotation.z=PI/2;const bl=G(g,1.15,2.05,.1);bx(bl,3.6,1.35,2.75,'#ff6b57',0,-.1,0);bx(bl,.4,1.4,2.8,'#fff',-1.7,-.1,0);for(let i=0;i<3;i++)bx(bl,.35,1.37,2.77,GOLD,-.7+i*.95,-.1,0);
 const zz=[...Array(3)].map(()=>pl(g,.8,.8,tex(160,160,k=>txt(k,'Z',80,84,140,BLU)),0,0,0));const st=stream(g,18,.28),pile=[...Array(60)].map((_,i)=>{const q=coin(g,.3);const a=rnd()*6.3,r=rnd()*1.5;q.position.set(1.6+cos(a)*r,.06+(1.5-r)*rnd()*.8,2.6+sin(a)*r*.6);q.rotation.set(rnd()*.5,rnd()*6,rnd()*.5);return q});const ca=mascot(g,.95);ca.g.position.set(1.9,0,2.9);
 sets.bed.cost=(u,c)=>u<c.n3+.95?0:u<c.n4?500:mx(500,6000,io((u-c.n4)/1.35));
 sets.bed.up=(n,u,c)=>{const y=u>c.c4-.15,f=io((u-c.n4)/1.35),v=sets.bed.cost(u,c);ck.set(540+v/100);bl.scale.y=1+.05*sin(u*3);pile.forEach((q,i)=>q.visible=i<v/100&&!(y&&q.position.x>.7));st(u,v>0&&!y,[.6,2.6,1.3],[1.7,.3,2.8],1.5,u>c.n4?1.6:.7,.9);const wk=u>c.h3-.1&&u<c.h3e;ck.g.visible=wd.visible=!wk;h.set({eye:y?1.35:wk?.35:.07,m:y?.6:wk?talk(u,c,'h3')*.6:.1,br:y?1.4:0,L:[0,-.1],R:[0,.1]});zz.forEach((q,i)=>{const a=(u*.5+i/3)%1;q.visible=!y&&!wk;q.position.set(-1.9+a*1.2,3.2+a*1.1,.9);q.scale.setScalar(sin(a*PI)+.01)});
  ca.g.visible=y;ca.g.position.x=mx(5,1.75,bk((u-c.c4+.15)/.35))-.55;ca.m.scale.y=.4+talk(u,c,'c4')*1.6;ca.b.rotation.z=sin(u*6)*.05;ca.ar[0].rotation.z=-1.5+sin(u*8)*.2;ca.ar[1].rotation.z=.3;
  if(y)shot(lerp([0,4.1,13.6],[0,4,13],cl((u-c.c4)/1.5)),[0,3.4,0]);else if(wk)shot([-1.5,3.3,mx(8,7.2,cl((u-c.h3)/1.2))],[-1.15,2.5,0]);else shot(lerp([.3,4.6,13.6],[0,4.4,12.8],io(u/2)),[0,3.5,0])}}
// 3 タクシー
{const g=S('taxi');bx(g,90,1,30,'#6d7288',0,-.5,0,0);bx(g,90,.3,5,'#d6d9e4',0,0,-5);const mv=G(g);for(let i=0;i<16;i++){bx(mv,2,.03,.25,'#fff',i*4-20,.03,2.6,0);const H=5+rnd()*5;const b=bx(mv,3.7,H,3,['#f0a35e','#e9e4da','#7fa8d8','#e07a6a','#8fc9a8'][i%5],i*4-20,H/2,-9);for(let a=0;a<2;a++)for(let j=0;j<floor(H/1.7);j++)bx(mv,.9,.9,.1,'#dff2ff',i*4-20.8+a*1.6,1.3+j*1.6,-7.48,0)}
 const X=taxi(g);X.g.position.set(0,0,-1.2);const hi=person(g,{s:.8}),dr=person(g,{shirt:'#2450d8',cap:'#1b2a5e',s:1.05}),h=person(g,{s:1.05});dr.g.position.set(-1.5,0,1.3);h.g.position.set(1.55,0,1.3);
 const P=G(g,0,5.75,-1);const mk=(a,b,col)=>pl(P,5.4,2.4,tex(1080,480,(k,w,hh)=>{k.fillStyle='#fffdf4';k.fillRect(0,0,w,hh);k.strokeStyle=col;k.lineWidth=22;k.strokeRect(11,11,w-22,hh-22);txt(k,a,w/2,125,92,INK);fit(k,b,w/2,315,w*.85,200,col)}),0,0,0);const A=mk('10分 早く着く','1,000円 得',GRN),B=mk('タクシー代','1,500円',RED),C=mk('差し引き','500円 損',RED);const st=stream(g,9,.28);
 sets.taxi.up=(n,u,c)=>{const e=u>c.e5-.15,z=u>c.h5-.15;mv.position.x=e?0:-((u*13)%20);X.wh.forEach(q=>q.rotation.z=e?0:-u*20);X.g.position.y=e?0:abs(sin(u*16))*.07;hi.g.visible=!e;hi.g.position.set(.1,1.55+X.g.position.y,-.75);hi.g.rotation.y=.5;hi.set({m:.7,eye:1.25,br:1.3,L:[0,-.2],R:[-.3,2.6+sin(u*9)*.2]});dr.g.visible=h.g.visible=e;
  A.visible=u>c.n5+1&&!e;B.visible=e&&!z;C.visible=z;P.scale.setScalar(max(.01,bk((u-(z?c.h5:e?c.e5:c.n5+1))/.3)));st(u,z,[1.1,1.3,2],[-1,1.3,2],.5,1,.15);
  dr.g.rotation.y=z?.25:.15;dr.set({m:talk(u,c,'e5')||.25,br:.6,L:[0,-.15],R:[-1.3,-.1+sin(u*8)*.1],hz:z?.1:0});h.g.rotation.y=-.2;h.set({m:z?talk(u,c,'h5')*.7:.6,eye:z?.7:1.4,br:z?-.2:1.5,an:z?-.35:0,hx:z?.15:0,L:z?[0,-.1]:[-.3,-1.2],R:z?[0,.1]:[-.3,1.2]});
  shot(lerp([.4,4.2,13.2],[0,4.1,12.5],io(u/5)),[0,3.7,0])}}
// 4 待ち合わせ
{const g=S('wait');bx(g,80,1,60,'#ffcf9e',0,-.5,0,0);for(let i=0;i<5;i++){const H=8+rnd()*5;bx(g,4.6,H,3,['#ff9ab8','#8fd3f0','#ffe27a','#b7a3e8','#8fc9a8'][i],-9.6+i*4.8,H/2,-10)}cy(g,.16,.2,5.3,'#4a5070',0,2.6,-3.4);const ck=clock(g,1.15,0,5.95,-3.2);sp(g,1.3,'#58c274',-4.6,1,-4);sp(g,1.3,'#58c274',4.6,1,-4);
 const f=person(g,{shirt:'#ff8fc0',pants:'#3f8cff',long:1,hair:'#8a5a34'});f.g.position.set(1.35,0,.9);const h=person(g,{s:.8});h.g.position.set(-2.1,0,-1.6);const st=stream(g,16,.3);const pile=[...Array(90)].map((_,i)=>{const q=coin(g,.3),a=rnd()*6.3,r=.55+rnd()*1.25;q.position.set(1.35+cos(a)*r,.06+max(0,1.5-r)*rnd()*1.1,1.2+sin(a)*r*.8);q.rotation.set(rnd()*.6,rnd()*6,rnd()*.6);return q});
 const sg=[-1,1].map(q=>bx(f.h,.42,.3,.08,INK,q*.24,.55,.68));bx(f.h,.2,.07,.08,INK,0,.6,.68);
 sets.wait.p=(u,c)=>cl((u-c.n6-1)/2.6);sets.wait.up=(n,u,c)=>{const p=sets.wait.p(u,c),y=u>c.f6-.15;ck.set(600+p*30);pile.forEach((q,i)=>q.visible=i<p*90);st(u,p>0,[-1.5,1.5,-1],[.75,1.3,1.5],1.3,1,.4);sg.forEach(s=>s.visible=y);f.g.rotation.y=y?-.15:-.35;f.set({m:y?talk(u,c,'f6')||.5:.4,br:y?1.4:.8,eye:1.1,L:y?[-.2,-2.5+sin(u*13)*.25]:[-1,.1],R:y?[-.2,2.5-sin(u*13)*.25]:[-1,-.1],y:y?abs(sin(u*10))*.25:0});h.g.rotation.y=.5;h.set({walk:u*16,m:.7,eye:1.35,br:1.5,an:-.3});shot(y?lerp([.3,4.1,12.8],[.2,4,12.2],cl((u-c.f6)/1.5)):lerp([-.3,4.3,13.2],[0,4.2,12.5],io(u/4)),[0,3.6,0])}}
// 5 教授が遅刻
{const g=S('prof');room(g,'#efe4cc','#c99a6a');const bt=(a,b,col)=>{const q=pl(g,6.2,2.5,tex(1240,500,(k,w,h)=>{k.fillStyle='#1f5a48';k.fillRect(0,0,w,h);k.strokeStyle='#8a5a34';k.lineWidth=24;k.strokeRect(12,12,w-24,h-24);txt(k,a,w/2,130,100,'#fff');fit(k,b,w/2,325,w*.88,210,col)}),0,6.15,-5.3);return q};const B=[bt('教授の遅刻','15分',YEL),bt('1,500円×200人','30万円',YEL),bt('本日の授業','休講',YEL)];
 for(let j=0;j<4;j++){bx(g,11,.2+j*.75,1.3,'#b98a5a',0,(.2+j*.75)/2,-1.3-j*1.15);}
 const N=28,C=crowd(g,N,0);const po=[...Array(N)].map((_,i)=>{const r=floor(i/7);return[(i%7-3)*1.15+(r%2?.3:-.3),.2+r*.75,-1.3-r*1.15,rnd()*6]});
 const t=person(g,{shirt:'#4a5070',pants:'#33384e',hair:'#cfcfd8',suit:1,glass:1,beard:1,s:1.12});const st=stream(g,26,.28);
 sets.prof.v=(u,c)=>300000*io((u-c.n8)/3);sets.prof.up=(n,u,c)=>{const a=u>c.n8-.1,y=u>c.g8-.12,p=io((u-.9)/1);B[0].visible=!a;B[1].visible=a&&!y;B[2].visible=y;B.forEach(q=>q.scale.setScalar(max(.01,bk((u-(y?c.g8:a?c.n8:0)+.1)/.3))));
  for(let i=0;i<N;i++){const[x,yy,z,o]=po[i],e=a?1:0;C.at(i,{x,y:yy+e*abs(sin(u*(y?11:7)+o))*(y?.4:.14),z,s:.62,up:a?.75+.25*sin(u*8+o):0,ry:sin(u+o)*.15})}C.done();
  t.g.position.set(mx(5.5,0,p),0,1.5);t.g.rotation.y=p<1?-.9*(1-p):0;st(u,a&&!y,[0,1.7,.6],[0,2.7,-3.4],0,1.1,3.2);t.set({walk:p>0&&p<1?u*16:null,m:y?talk(u,c,'g8')||.3:a?.5:.3,eye:a?1.4:1.1,br:a?1.5:.5,L:y?[-.2,-2.5]:a?[-.5,-.9+sin(u*22)*.1]:[0,-.15],R:y?[-.2,2.5]:a?[-.5,.9+sin(u*22)*.1]:[0,.15],hz:a&&!y?sin(u*20)*.04:0});
  shot(y?lerp([0,4.1,12.8],[0,4,12.2],cl((u-c.g8)/1.8)):lerp([.4,4.4,13.6],[0,4.2,12.8],io(u/5)),[0,3.7,0])}}
// 6 だれもいない教室
{const g=S('sun');room(g,'#bfe3d0','#c99a6a');const ck=clock(g,1,-2.25,6.15,-5.4);const cal=pl(g,2.7,2.7,tex(540,540,k=>{k.fillStyle='#fff';k.fillRect(0,0,540,540);k.fillStyle=RED;k.fillRect(0,0,540,140);txt(k,'今日は',270,74,80,'#fff');txt(k,'日曜',270,345,210,RED)}),1.0,6.05,-5.3);bx(g,8,.2,.2,'#8a5a34',0,4.1,-5.6);
 for(const z of[-3.6,-1.6])for(const x of[-2.7,0,2.7]){bx(g,2,.14,.9,'#e0b070',x,1.35,z);[-.8,.8].forEach(q=>bx(g,.12,1.3,.7,'#8a8fa8',x+q,.65,z))}
 const h=person(g);const ca=mascot(g,.95);const tw=G(g);for(let i=0;i<7;i++){const r=add(tw,new T.TorusGeometry(.5,.045,5,12),'#a9854a');r.rotation.set(i*.9,i*1.3,i)}
 const cf=[...Array(36)].map((_,i)=>[bx(g,.2,.28,.04,SH[i%8],0,0,0,0),(rnd()-.5)*8,rnd(),rnd()*3-1]);
 sets.sun.up=(n,u,c)=>{const w=u>c.h9-.12&&u<c.c9-.3,y=u>c.c9-.12,z=u>c.h10-.15,p=io(u/1.5);ck.set(y||u>1.5?540:539);cal.visible=y&&!z;ck.g.visible=!z;cal.scale.setScalar(max(.01,bk((u-c.c9+.1)/.3)));cf.forEach(([m,x,o,q])=>{const k=(u*.45+o)%1;m.visible=w;m.position.set(x,9*(1-k),q);m.rotation.set(u*5+o*9,u*4,o*6)});
  h.g.position.set(mx(-5.5,y?-1.3:0,y?1:p),0,1.2);h.g.rotation.y=p<1?.9*(1-p):y&&!z?.45:0;h.set(w?{m:talk(u,c,'h9')||.7,eye:1.3,br:1.5,L:[-.2,-2.6+sin(u*16)*.2],R:[-.2,2.6-sin(u*16)*.2],y:abs(sin(u*10))*.4}:z?{m:talk(u,c,'h10')*.5,eye:.5,br:-.3,an:-.4,hx:.2,hz:.12,L:[0,-.05],R:[0,.05]}:y?{m:.15,eye:1.4,br:1.5,L:[0,-.2],R:[0,.2]}:{walk:p<1?u*14:null,m:.4,eye:1.1,br:.9,hy:p<1?0:sin(u*3)*.4});
  ca.g.visible=y&&!z;ca.g.position.set(mx(5,1.45,bk((u-c.c9+.12)/.35)),0,1.1);ca.m.scale.y=.4+talk(u,c,'c9')*1.6;ca.b.rotation.z=sin(u*5)*.05;ca.ar[0].rotation.z=-.4;ca.ar[1].rotation.z=2.1+sin(u*8)*.15;tw.visible=y;tw.position.set(-5+(u-c.c9)*3.4,.55+abs(sin(u*5))*.35,2.9);tw.rotation.z=-u*5;
  if(z)shot([-1.25,3.3,mx(8,7,cl((u-c.h10)/1.6))],[-1.2,2.65,1.2]);else shot(lerp([.3,4.4,13.4],[0,4.2,12.6],io(u/4)),[0,3.7,0])}}
// 7 まとめ
{const g=S('out');city(g);const B=G(g,0,0,-6);bx(B,11.4,10.6,.8,'#3a4058',0,9.6,0);[-4,4].forEach(x=>cy(B,.35,.45,5,'#3a4058',x,2.4,0,8));
 const rows=[['5分 遅刻','500円'],['30分 遅刻','3,000円'],['1時間 遅刻','6,000円'],['毎日5分を、20日','10,000円']];pl(B,10.8,10,tex(1080,1000,x=>{x.fillStyle='#fff';x.fillRect(0,0,1080,1000);x.fillStyle=BLU;x.fillRect(0,0,1080,150);fit(x,'1分100円 早見表',540,80,1000,92,'#fff');rows.forEach(([a,b],i)=>{const y=239+i*177;x.fillStyle=i==3?'#ffd9d4':i%2?'#fff':'#fff4cf';x.fillRect(0,y-89,1080,177);txt(x,a,45,y,i==3?56:64,INK,F,'left');txt(x,b,1040,y,i==3?88:96,RED,F,'right')});x.fillStyle=YEL;x.fillRect(0,860,1080,140);fit(x,'今月の合計をコメントで',540,932,1000,76,INK)}),0,9.6,.45);
 bx(g,5.8,1.4,2.4,'#c98f4a',0,.7,14);const ca=mascot(g,.85);ca.g.position.set(-1.4,1.4,14);const h=person(g,{s:.62});h.g.position.set(1.35,1.4,14.2);const st=stream(g,8,.16);
 sets.out.up=(n,u,c)=>{ca.m.scale.y=.35;ca.m.scale.x=1.8;ca.ar[0].rotation.z=-2.3+sin(u*9)*.25;ca.ar[1].rotation.z=.4;h.set({R:[0,2.7+sin(u*12)*.3],L:[0,-.2],m:.4,br:1,y:abs(sin(u*6))*.3,eye:1.1});st(u,1,[1.3,2.6,14.8],[-.1,1.5,15],.9,.7,.3);shot([0,4.2,30-u*.15],[0,7.2,-6])}}
const SKY={hook:'#7cc8ff',rule:'#9adcf5',bed:'#a9c8f5',taxi:'#ffe08a',wait:'#a6e3f5',prof:'#efe4cc',sun:'#bfe3d0',out:'#7cc8ff'};
const RG={out:[34,0]};
const pill=(a,v,b)=>`<span>${a}<i>${v}</i>${b}</span>`,yen=v=>round(v/100)*100,ys=v=>yen(v).toLocaleString('en-US');
const NOTE={hook:'※お話はすべて想像です',out:'※お話はすべて想像です<br>声：VOICEVOX（雀松朱司・玄野武宏・麒ヶ島宗麟・黒沢冴白・春日部つむぎ・白上虎太郎）'};
window.DUR=TL.dur;
window.render=t=>{const i=TL.scenes.findLastIndex(s=>t>=s[1]-1e-6),[n,s,e,c]=TL.scenes[i],u=t-s;for(const q in sets)sets[q].visible=q==n;W.background=new T.Color(SKY[n]);W.fog=n=='out'?new T.Fog(SKY[n],80,200):null;
 hemi.intensity=1.9;sun.intensity=2.4;sun.color.set('#fff2d8');const[w,cz]=RG[n]||[13,0];sun.position.set(8,30,cz+24);sun.target.position.set(0,0,cz);const sc=sun.shadow.camera;sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.far=170;sc.updateProjectionMatrix();
 sets[n].up(n,u,c);R.render(W,cam);
 const ti=n=='hook'?'もしも<b>遅刻</b>が<br>1分<b>100円</b><br>だったら？':n=='out'?'今月<b>何円分</b>？':'';
 // 画面に出し続ける数字
 const pi=n=='rule'?pill('1分 遅刻で','100','円'):n=='bed'?pill('今日の遅刻代',ys(sets.bed.cost(u,c)),'円'):n=='taxi'?(u>c.h5-.15?pill('急いだ結果','−500','円'):u>c.e5-.15?pill('お会計','1,500','円'):pill('助かる','1,000','円')):n=='wait'?pill('友だちの もうけ',ys(3000*sets.wait.p(u,c)),'円'):n=='prof'?(u>c.n8-.1?pill('教授の支払い',ys(sets.prof.v(u,c)),'円'):pill('教授の遅刻','15','分')):n=='sun'?pill('今日の遅刻代','0','円'):'';
 $('ti').innerHTML=ti;$('ti').style.transform=n=='hook'?`scale(${1+.04*(1-eo(u/.25))})`:`scale(${bk(u/.3)})`;$('ti').style.fontSize=n=='out'?'92px':'';$('pi').innerHTML=pi;$('pi').style.transform=`scale(${bk((u+.08)/.25)})`;
 const cp=TL.caps.findLast(q=>t>=q[0]&&t<q[1]),col=cp&&({h:'#ffe45c',g:'#ffb27a',c:'#9dffc4',e:'#a9d4ff',f:'#ffb8dc'}[cp[3]]||'#fff');$('ca').innerHTML=cp&&n!='hook'&&n!='out'?`<div class=ol style="color:${col};transform:scale(${bk((t-cp[0]+.05)/.14)})">${cp[2]}</div>`:'';
 $('no').innerHTML=NOTE[n]||'';$('no').style.fontSize=(NOTE[n]||'').length>32?'25px':'30px';$('fl').style.opacity=i?.55*(1-cl(u/.1)):0};
render(0);window.ok=1;
