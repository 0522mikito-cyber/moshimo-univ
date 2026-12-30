import {T,TL,$,R,W,cam,hemi,sun,rnd,sin,cos,PI,max,min,abs,floor,round,cl,eo,io,mx,bk,M,add,bx,cy,sp,G,tex,txt,pl,sign,person,mascot,crowd,city,SH,HA} from './lib.js';
const sets={},S=n=>sets[n]=G(W),talk=(u,c,k)=>u>=c[k]&&u<c[k+'e']?.15+.75*abs(sin(u*14)):0;
const shot=(a,b)=>{cam.position.set(...a);cam.lookAt(...b)},lerp=(a,b,p)=>a.map((x,i)=>mx(x,b[i],p));
const F='"Dela Gothic One"',INK='#14142a',RED='#d8342b',YEL='#ffdf2e',BLU='#2450d8';
const fit=(x,s,X,Y,w,z,c)=>{x.font=`400 ${z}px ${F}`;const m=x.measureText(s).width;txt(x,s,X,Y,m>w?z*w/m:z,c)};
// 商品：単位のパック と おにぎり
const PT={},pack=(p,x,y,z,top='1単位',col=BLU,s=1)=>{const g=G(p,x,y,z);g.scale.setScalar(s);bx(g,1.16,1.3,.4,'#fff',0,.65,0);bx(g,.4,.14,.42,col,0,1.36,0);
 PT[top+col]??=tex(330,370,(k,w,h)=>{k.fillStyle='#fff';k.fillRect(0,0,w,h);k.fillStyle=col;k.fillRect(0,0,w,235);fit(k,'単位',w/2,125,w*.86,150,'#fff');fit(k,top,w/2,305,w*.9,92,col)});pl(g,1.12,1.26,PT[top+col],0,.65,.21);return g};
const oni=(p,x,y,z)=>{const g=G(p,x,y,z),c=cy(g,.72,.72,.5,'#fff',0,.42,0,3);c.rotation.x=PI/2;c.rotation.y=PI;bx(g,.55,.5,.54,INK,0,.3,0);return g};
const shelf=(p,w,ys,z,col='#e9edf5')=>{bx(p,w+.4,ys.at(-1)+2.2,.2,'#cfd6e6',0,(ys.at(-1)+2.2)/2,z-.7);ys.forEach(y=>{bx(p,w,.16,1.4,col,0,y-.08,z);bx(p,w,.34,.08,RED,0,y-.17,z+.72)})};
const clerk=(p,o={})=>person(p,{shirt:'#ff8fc0',hair:'#8a5a34',long:1,apron:'#1f7a55',...o});
const prof=p=>person(p,{shirt:'#3a4058',suit:1,side:1,hair:'none',glass:1,beard:1});
// 0 お店
{const g=S('hook');city(g).position.z=-8;bx(g,11,8.6,3,'#f4f6fb',0,4.3,-3);bx(g,11.3,1.7,3.4,'#1f9e6a',0,7.9,-2.9);bx(g,11.35,.3,3.45,YEL,0,7,-2.9);sign(g,9.4,1.4,[['もしもマート',125,'#fff']],'#1f9e6a','#fff',0,7.95,-1.17);
 const P=[];[4.6,2.9,1.2].forEach((y,r)=>{bx(g,10.2,.16,1.3,'#cfd6e6',0,y-.08,-1);[0,1,2,3,4].forEach(i=>P.push(pack(g,-4+i*2,y,-.8,['必修','2単位','4単位','体育','語学'][(i+r*2)%5],[BLU,RED,'#1f9e6a','#b06bff','#e8763a'][(i+r)%5],1.12)))});
 const h=person(g);h.g.position.set(-1.3,0,4);h.g.scale.setScalar(.85);const m=mascot(g,.8);m.g.position.set(1.5,0,4);
 sets.hook.up=(n,u,c)=>{P.forEach((q,i)=>{const k=bk((u+.35-i*.03)/.3);q.scale.setScalar(1.12*max(.01,k));q.rotation.y=sin(u*5+i)*.14});h.g.rotation.y=.12;h.set({L:[-.2,-2.4+sin(u*18)*.2],R:[-.2,2.4-sin(u*18)*.2],m:.7,br:1.3,eye:1.3,y:abs(sin(u*9))*.2,hz:sin(u*4)*.06});m.b.rotation.z=sin(u*8)*.1;m.m.scale.y=1.5;m.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*2);shot(lerp([.5,4.9,20],[0,4.9,18.6],io(u/3)),[0,5.9,0])}}
// 1 ルール
{const g=S('rule');bx(g,60,1,40,'#ffd23d',0,-.5,0,0);bx(g,60,40,.5,'#ffe27a',0,10,-6,0);shelf(g,7.2,[3.3,5.2],-1.6);
 const P=[];[3.3,5.2].forEach((y,r)=>{[-2.75,-1.4].forEach(x=>oni(g,x,y,-1.4));[0,1.4,2.8].forEach((x,i)=>P.push(pack(g,x,y,-1.4,'1単位',BLU,1)))});
 const tag=G(g,1.3,4.45,.3);pl(tag,3.9,1.35,tex(780,270,(k,w,h)=>{k.fillStyle=YEL;k.fillRect(0,0,w,h);k.strokeStyle=RED;k.lineWidth=18;k.strokeRect(9,9,w-18,h-18);fit(k,'1単位 500円',w/2,h/2+4,w*.88,130,RED)}),0,0,0);
 const h=person(g);h.g.position.set(-1.9,0,1);const m=mascot(g,.9);m.g.position.set(1.7,0,1);
 sets.rule.up=(n,u,c)=>{const z=u>1.05;tag.visible=z;tag.scale.setScalar(max(.01,bk((u-1.05)/.3)));P.forEach((q,i)=>q.rotation.y=sin(u*5+i)*.2);h.g.rotation.y=.4;h.set({hx:-.12,br:z?1.4:.4,m:z?.6:.1,eye:z?1.25:1,L:[0,-.2],R:z?[-.2,2.5+sin(u*10)*.15]:[0,.2]});m.b.rotation.z=sin(u*6)*.07;m.m.scale.y=z?1.3:.4;m.ar[0].rotation.z=z?-2.2:-.3;shot(lerp([-1.1,4.2,15],[.3,4.2,13.8],io(u/3.2)),[0,3.5,0])}}
// 2 売り切れ
{const g=S('sold');bx(g,40,1,30,'#d9dde8',0,-.5,0,0);bx(g,40,16,.5,'#8fc9d8',0,8,-6,0);shelf(g,7.2,[3.3,5.2],-1.8);const P=[];[5.2,3.3].forEach(y=>[-2.8,-1.4,0,1.4,2.8].forEach(x=>P.push(pack(g,x,y,-1.6,'必修',RED,1))));
 const so=G(g,0,5,-.6);pl(so,6.2,1.9,tex(1240,380,(k,w,h)=>{k.fillStyle='#fff';k.fillRect(0,0,w,h);k.strokeStyle=RED;k.lineWidth=30;k.strokeRect(15,15,w-30,h-30);fit(k,'必修 売り切れ',w/2,h/2+6,w*.86,190,RED)}),0,0,0);so.rotation.z=.06;
 const h=person(g);h.g.position.set(-1.7,0,1);const f=clerk(g);f.g.position.set(1.8,0,.8);
 sets.sold.up=(n,u,c)=>{const e=c.n3e-.55,z=u>e,y=u>c.f3-.15;P.forEach((q,i)=>{const k=cl((u-.45-i*.13)/.25);q.visible=k<1;q.position.y=(i<5?5.2:3.3)+k*k*2.5;q.position.z=-1.6+k*4;q.rotation.z=k*2});so.visible=z&&!y;so.scale.setScalar(max(.01,1+1.2*(1-eo((u-e)/.2))));
  h.g.rotation.y=.25;h.set({L:z?[-.2,-2.7]:[-1.3,-.2],R:z?[-.2,2.7]:[-1.3+sin(u*12)*.3,.2],m:z?.8:.3,br:z?1.5:.6,eye:z?1.35:1.1});f.g.rotation.y=y?-.12:-.2;f.set({m:talk(u,c,'f3')||.3,R:y?[0,2.5+sin(u*11)*.3]:[0,.15],L:[0,-.15],eye:1.1,br:.8,hz:y?sin(u*6)*.07:0});
  if(y)shot([1.5,3.5,mx(8.6,7.8,cl((u-c.f3)/1.6))],[1.5,2.6,0]);else shot(lerp([.6,4.5,14.8],[0,4.3,13.8],io(u/3)),[0,3.7,-.5])}}
// 3 半額シール
{const g=S('half');bx(g,40,1,30,'#6a6f96',0,-.5,0,0);bx(g,40,16,.5,'#39406e',0,8,-6,0);shelf(g,7.2,[3.3,5.2],-1.8);
 const st=tex(300,300,(k,w)=>{k.fillStyle=RED;k.beginPath();for(let i=0;i<32;i++){const r=i%2?148:122,a=i*PI/16;k.lineTo(150+cos(a)*r,150+sin(a)*r)}k.fill();txt(k,'半額',150,156,100,YEL)}),P=[];[5.2,3.3].forEach(y=>[-2.8,-1.4,0,1.4,2.8].forEach(x=>{const q=pack(g,x,y,-1.6,'2単位',BLU,1);P.push(pl(q,1.05,1.05,st,.2,.55,.3))}));
 const b=prof(g);b.g.position.set(1.2,0,.5);const hold=pl(b.ar[1],1,1,st,0,-.95,.25);const h=person(g);h.g.position.set(-2.5,0,1.8);const fr=[['#8a5a34','#3f8cff',-1.35],['#5a3a28','#ff6b57',-.2]].map(([hr,sh,x],i)=>{const q=person(g,{hair:hr,shirt:sh,long:i});q.g.position.set(x,0,2.3);q.g.scale.setScalar(.82);return q});
 sets.half.up=(n,u,c)=>{const y=u>c.g4-.2,t0=c.n4e-1.75;P.forEach((q,i)=>{const k=cl((u-t0-i*.16)/.14);q.visible=k>0;q.scale.setScalar(1+1.3*(1-k))});b.g.position.x=y?1.2:mx(5,1.6,io((u-.5)/.8));b.g.rotation.y=y?0:u<1.3?-.7:0;b.set({walk:!y&&u>.5&&u<1.3?u*13:null,m:talk(u,c,'g4')*.8||.1,R:y?[-1.1,.35]:[-.3,2.2+sin(u*20)*.4],L:[0,-.2],br:.7,hz:y?sin(u*4)*.06:0});
  [h,...fr].forEach((q,i)=>{q.g.visible=!y;q.g.rotation.y=.5;q.set({eye:1.35,br:1.4,m:.2+.3*abs(sin(u*6+i)),L:[-1.2+sin(u*15+i)*.2,.1],R:[-1.2-sin(u*15+i)*.2,-.1],y:abs(sin(u*8+i))*.08})});
  if(y)shot([1.1,3.5,mx(8.2,7.3,cl((u-c.g4)/1.7))],[1.2,2.65,0]);else shot(lerp([-.5,4.5,14.8],[0,4.3,13.8],io(u/3.4)),[0,3.7,-.5])}}
// 4 レジ
const steam=(g,n)=>[...Array(n)].map(()=>sp(g,.28,new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.7}),0,0,0,1));
{const g=S('warm');bx(g,40,1,30,'#d9dde8',0,-.5,0,0);bx(g,40,16,.5,'#ffb27a',0,8,-6,0);bx(g,40,.8,.6,'#1f9e6a',0,6.9,-5.6);bx(g,40,.2,.62,YEL,0,6.4,-5.6);
 bx(g,8.4,1.5,1.5,'#fff',0,.75,.4);bx(g,8.6,.16,1.7,'#1f9e6a',0,1.56,.4);const re=G(g,2,1.64,.4);bx(re,1.1,.6,.8,'#5a6278',0,.3,0);bx(re,.9,.55,.1,'#9dffc4',0,.9,-.2);
 bx(g,3,2.6,1.4,'#8a92aa',-2.1,1.3,-3.6);const mw=G(g,-2.1,2.6,-3.4);bx(mw,2.5,1.6,1.2,'#e4e8f4',0,.8,0);const wi=add(mw,new T.PlaneGeometry(1.6,1.1),new T.MeshBasicMaterial({color:'#ffcf4a'}),-.3,.8,.61,0);bx(mw,.2,.2,.1,RED,.9,1.1,.62);
 const f=clerk(g);f.g.position.set(.75,.35,-1.1);const pk=pack(g,-.55,1.64,.5,'優',RED,.85);const h=person(g);h.g.position.set(-1.9,0,1.9);
 sets.warm.up=(n,u,c)=>{const y=u>c.f5-.12&&u<c.f5e+.1,z=u>c.h5-.2;f.set({m:talk(u,c,'f5')||.3,L:y?[-1.3,.1]:[-.6,-.1],R:y?[-.2,2.2]:[-.6,.1],eye:1.1,br:.9,hz:y?.1:0});f.g.rotation.y=z||!y?-.4:0;h.g.visible=!y;h.g.rotation.y=z?.35:.9;h.set({m:talk(u,c,'h5')||.1,br:z?.9:.3,eye:1.1,hx:z?.12*max(0,sin((u-c.h5)*7)):0,L:[0,-.15],R:[-.5,.1]});pk.rotation.y=sin(u*3)*.15;
  if(z)shot([-.9,3.3,mx(8.4,7.8,cl((u-c.h5)/1.4))],[-1.35,2.55,1]);else if(y)shot([.6,3.7,mx(9,8.2,cl((u-c.f5)/1.6))],[.4,2.75,-.5]);else shot(lerp([.6,4.4,14],[0,4.2,13.2],io(u/2)),[0,3.4,0])}}
// 5 優が可に
{const g=S('melt');bx(g,60,60,.5,'#ff9a4a',0,0,-7,0);const ry=G(g,0,0,-6.6);for(let i=0;i<12;i++){const q=G(ry);q.rotation.z=i*PI/6;const m=add(q,new T.ConeGeometry(2,22,3),'#ffb45e',0,11,0,0);m.scale.z=.01;m.rotation.x=PI}
 cy(g,2.9,2.9,.3,'#dfe6f4',0,-2.35,0,24);const card=(s,col)=>{const q=G(g,0,-2.2,0);bx(q,4,4.6,.5,'#fff',0,2.3,0);pl(q,3.8,4.4,tex(570,660,(k,w,h)=>{k.fillStyle='#fffdf4';k.fillRect(0,0,w,h);k.fillStyle=INK;k.fillRect(0,0,w,130);txt(k,'成績',w/2,70,88,'#fff');txt(k,s,w/2,400,400,col)}),0,2.3,.27);return q};const A=card('優',RED),B=card('可','#5a6a9a');
 const pud=sp(g,1,'#fff',0,-2.1,.3,2),dr=[-1.5,-.6,.5,1.4].map(x=>{const d=sp(g,.3,'#fff',x,0,.3,1);return d}),sm=steam(g,10);
 sets.melt.up=(n,u,c)=>{ry.rotation.z=u*.35;const t=c.n6+(c.n6e-c.n6)*.42,k=cl((u-t)/.75),r=u>t+.85;A.visible=!r;B.visible=r;A.scale.set(1+k*.45+sin(u*16)*.015,1-k*.88,1);A.rotation.z=sin(u*9)*.05*k;const j=bk((u-t-.85)/.3);B.scale.set(1.06,max(.05,j)*.96,1);B.rotation.z=-.05;pud.scale.set(.5+k*2.4,.15+.12*k,.5+k*1.5);pud.visible=k>0;dr.forEach((d,i)=>{const w=(u*1.4+i*.27)%1;d.visible=k>0&&!r;d.position.y=mx(2.2*(1-k),-2.1,w);d.scale.set(1,1.5,1)});sm.forEach((s,i)=>{const w=(u*.6+i/10)%1;s.position.set(-2.6+i*.58+sin(u*3+i)*.25,-1+w*5,1);s.scale.setScalar(.4+w);s.material.opacity=.7*(1-w)});shot([0,1.2,mx(13.4,12.2,cl(u/3))],[0,-.1,0])}}
// 6 単位を落とす
{const g=S('drop');bx(g,80,1,50,'#4a5078',0,-.5,0,0);bx(g,80,.3,5,'#7a82a8',0,.0,-2.8,0);const po=[...Array(9)].map((_,i)=>{const q=G(g,0,0,-5);cy(q,.14,.18,7,'#2a2f4e',0,3.5,0,6);sp(q,.42,new T.MeshBasicMaterial({color:'#fff3b0'}),0,7,0,1);bx(q,3.7,2.2,.3,'#8a92b8',2.4,1.1,0);return q});const mo=sp(g,2,new T.MeshBasicMaterial({color:'#fff3b0'}),4,14,-24,2);
 for(let i=0;i<5;i++)bx(g,.18,.04,1.6,'#14142a',1.25+i*.34,.03,3,0);bx(g,2.1,.03,2,'#8a92a8',1.93,.0,3,0);
 const h=person(g);h.g.position.set(-.9,0,1);const ba=G(g);bx(ba,1.2,1.2,.7,'#fff',0,-.6,0);bx(ba,.8,.35,.72,'#1f9e6a',0,-.5,.02);const P=[...Array(9)].map((_,i)=>pack(g,0,0,0,'2単位',[BLU,RED,'#1f9e6a'][i%3],.62));
 sets.drop.up=(n,u,c)=>{const t=c.n7e-.55,z=u>t,y=u>c.h7-.12,d=min(u,t)*3.4;po.forEach((q,i)=>q.position.x=((i*5-d+45)%45)-20);h.g.rotation.y=z?.15:1.1;h.set(z?{L:[-.2,-2.75+sin(u*22)*.1],R:[-.2,2.75-sin(u*22)*.1],m:talk(u,c,'h7')||.8,eye:1.4,br:1.6,hx:y?0:.25}:{walk:u*9,m:.3,eye:.9,br:.8});
  ba.position.set(.35,1.55+(z?0:abs(sin(u*9))*.12),1.5);ba.visible=!z||u<t+.12;ba.rotation.z=z?0:sin(u*9)*.15;if(z)ba.scale.set(1.25,.7,1);else ba.scale.set(1,1,1);
  P.forEach((q,i)=>{const w=u-t;q.visible=z;const T1=.55+i*.05,x=.35+(i-4)*.32*min(1,w*2.4)+(i%2?.2:0),hh=w<T1?1.2+3*w-(1.2+3*T1)/(T1*T1)*w*w:abs(sin((w-T1)*7))*.7*Math.exp(-(w-T1)*3);q.position.set(x+max(0,w-T1)*.5,max(.02,hh),1.8+(i%3)*.65);q.rotation.set(0,sin(i)*.6,w<T1?w*(i%2?7:-7):(i%2?1:-1)*1.35)});
  if(y)shot([-.3,3.7,mx(9.6,8.6,cl((u-c.h7)/1.2))],[-.35,2.55,1]);else shot([.4,3.9,mx(13.4,12.6,cl(u/2.6))],[.1,3.2,0])}}
// 7 レシート
{const g=S('calc');bx(g,80,80,.5,'#2a3a6a',0,0,-6,0);const p=G(g);bx(p,6.2,8.2,.12,'#fffdf4',0,0,0);for(let i=0;i<10;i++){const q=bx(p,.44,.44,.1,'#fffdf4',-2.79+i*.62,-4.1,0);q.rotation.z=PI/4}
 const row=(y,h,f)=>pl(p,5.8,h,tex(1160,h*200|0,f),0,y,.1);row(3.35,1.1,(k,w,h)=>{fit(k,'国立大学 4年分',w/2,h/2,w*.95,130,INK)});row(2.6,.2,(k,w,h)=>{k.fillStyle=INK;for(let i=0;i<30;i++)k.fillRect(i*40,h/2-4,24,8)});
 const it=(a,b,col)=>(k,w,h)=>{txt(k,a,20,h/2,76,INK,F,'left');txt(k,b,w-20,h/2,88,col,F,'right')};const R1=[row(1.95,.9,it('授業料 1年','535,800円',INK)),row(.95,.9,it('× 4年','2,143,200円',INK)),row(-.05,.9,it('÷ 卒業の単位','124',INK))];
 const tot=G(p,0,-1.65,.15);pl(tot,5.8,1.9,tex(1160,380,(k,w,h)=>{k.fillStyle=YEL;k.fillRect(0,0,w,h);txt(k,'1単位',w/2,78,92,INK);fit(k,'約17,000円',w/2,245,w*.92,210,RED)}),0,0,0);p.scale.setScalar(.8);
 sets.calc.up=(n,u,c)=>{const t=c.n8+1.0;R1.forEach((q,i)=>{const k=(u-t-i*.55)/.25;q.visible=k>0;q.scale.setScalar(max(.01,bk(k)))});const k=(u-(c.n9e-1.45))/.3;tot.visible=k>0;tot.scale.setScalar(k<1?1+1.2*(1-eo(k)):1+.02*sin(u*10));p.position.y=mx(-11,.05,eo(u/.6));p.rotation.z=mx(.12,-.015,eo(u/.8));p.rotation.y=sin(u*1.2)*.05;shot([0,0,mx(16,15,cl(u/7))],[0,-.1,0])}}
// 8 教室
{const g=S('clas');bx(g,40,1,30,'#c99a6a',0,-.5,0,0);bx(g,40,16,.5,'#efe4cc',0,8,-6,0);const bd=G(g);bx(bd,8,3.5,.2,'#8a5a34',0,5.4,-5.6);pl(bd,7.6,3.1,tex(1520,620,(k,w,h)=>{k.fillStyle='#1f5a48';k.fillRect(0,0,w,h);txt(k,'授業1回の値段',w/2,150,120,'#fff');fit(k,'約2,300円',w/2,400,w*.9,250,YEL)}),0,5.4,-5.45);
 bx(g,6.6,.2,1.7,'#e0b070',0,1.75,1);[-2.9,2.9].forEach(x=>bx(g,.2,1.7,1.4,'#8a5a34',x,.85,1));bx(g,1.5,.08,1,'#fff',-1.2,1.89,1.3);const h=person(g);h.g.position.set(-1.2,.35,-.35);const m=mascot(g,.75);m.g.position.set(1.55,1.85,.9);
 const Z=[0,1,2].map(i=>pl(g,.9,.9,tex(160,160,k=>txt(k,'Z',80,84,140,BLU)),0,0,0)),co=[...Array(8)].map(()=>{const q=cy(g,.32,.32,.1,'#ffc72e',0,0,0,14);return q});
 sets.clas.up=(n,u,c)=>{const w=u>c.c10e+.1,y=u>c.h10-.25,s=!w;bd.visible=!y;h.set(s?{eye:.08,hx:.42+sin(u*2.4)*.06,hz:.16,lean:.12,m:.25+.15*sin(u*2.4),L:[-1,.25],R:[-1,-.25],br:.1}:{eye:1.3,br:y?-.2:1.5,m:talk(u,c,'h10')*.6||.15,L:[-1,.2],R:[-1,-.2],hx:y?.1:0});
  const t=talk(u,c,'c10');m.m.scale.y=t?.5+t*1.5:.35;m.g.rotation.y=-.3;m.b.rotation.z=sin(u*4)*.05;m.ar[0].rotation.z=u>c.c10-.1?-1.4+sin(u*9)*.2:-.3;m.ar[1].rotation.z=.3;
  Z.forEach((q,i)=>{const k=(u*.6+i/3)%1;q.visible=s;q.position.set(-.35+k*1.2,3+k*.65,.8);q.scale.setScalar(.4+k*.7)});co.forEach((q,i)=>{const k=(u*.55+i/8)%1;q.visible=!y;q.position.set(-2.3-k*.9+sin(i*2)*.2,2.2+k*1.7,.3);q.rotation.set(PI/2,0,u*5+i)});
  if(y)shot([-1.1,3.5,mx(7.4,6.4,cl((u-c.h10)/1.8))],[-1.2,2.65,0]);else shot(lerp([.6,4.5,14.4],[0,4.3,13.2],io(u/4)),[0,3.9,0])}}
// 9 まとめ
{const g=S('out');city(g);const B=G(g,0,0,-6);bx(B,11.4,10.6,.8,'#3a4058',0,9.6,0);[-4,4].forEach(x=>cy(B,.35,.45,5,'#3a4058',x,2.4,0,8));
 const rows=[['4年間の授業料','約214万円'],['1単位','約17,000円'],['授業1回（90分）','約2,300円'],['10分寝ると','約260円']];pl(B,10.8,10,tex(1080,1000,x=>{x.fillStyle='#fff';x.fillRect(0,0,1080,1000);x.fillStyle=BLU;x.fillRect(0,0,1080,150);fit(x,'国立大「単位」の値段表',540,80,1000,86,'#fff');rows.forEach(([a,b],i)=>{const y=245+i*172;x.fillStyle=i%2?'#fff':'#fff4cf';x.fillRect(0,y-80,1080,166);txt(x,a,50,y-36,54,INK,F,'left');txt(x,b,1030,y+34,88,RED,F,'right')});x.fillStyle=YEL;x.fillRect(0,860,1080,140);fit(x,'保存して、眠い日に見る',540,932,1000,74,INK)}),0,9.6,.45);
 bx(g,5.6,1.4,2.4,'#c98f4a',0,.7,14);const ca=mascot(g,1.05);ca.g.position.set(-.55,1.4,14);const h=person(g,{s:.36});h.g.position.set(1.75,1.4,14.4);
 sets.out.up=(n,u,c)=>{ca.m.scale.y=.35;ca.m.scale.x=1.8;ca.ar[0].rotation.z=-2.3+sin(u*9)*.25;ca.ar[1].rotation.z=2.3-sin(u*9)*.25;h.set({R:[0,2.7+sin(u*12)*.3],L:[0,-.2],m:.3,y:abs(sin(u*6))*.3,eye:1.05});shot([0,4.2,30-u*.15],[0,7.2,-6])}}
const SKY={hook:'#7cc8ff',rule:'#ffe27a',sold:'#8fc9d8',half:'#39406e',warm:'#ffb27a',melt:'#ff9a4a',drop:'#1f2850',calc:'#2a3a6a',clas:'#efe4cc',out:'#7cc8ff'};
const RG={hook:[20,0],out:[34,0]};
const pill=(a,v,b)=>`<span>${a}<i>${v}</i>${b}</span>`;
const NOTE={rule:'※コンビニのお話は想像です',calc:'※国立大の授業料の標準額で計算。入学料は含みません',clas:'※2単位・全15回の授業の場合',out:'※授業料の標準額と124単位、2単位＝90分×15回で計算。大学により違います<br>声：VOICEVOX（雀松朱司・玄野武宏・麒ヶ島宗麟・春日部つむぎ・白上虎太郎）'};
// 画面に出し続ける数字「卒業まであと◯単位」[前, 後, 切り替わる時刻]
const PC={rule:[124,122,c=>c.n2e-.3],sold:[122,122,c=>0],half:[122,60,c=>c.n4e-1.2],warm:[60,60,c=>0],melt:[60,60,c=>0],drop:[60,124,c=>c.h7]};
window.DUR=TL.dur;
window.render=t=>{const i=TL.scenes.findLastIndex(s=>t>=s[1]-1e-6),[n,s,e,c]=TL.scenes[i],u=t-s;for(const q in sets)sets[q].visible=q==n;W.background=new T.Color(SKY[n]);W.fog=n=='out'?new T.Fog(SKY[n],80,200):n=='hook'?new T.Fog(SKY[n],60,260):null;
 hemi.intensity=1.9;sun.intensity=2.4;sun.color.set('#fff2d8');const[w,cz]=RG[n]||[13,0];sun.position.set(8,30,cz+24);sun.target.position.set(0,0,cz);const sc=sun.shadow.camera;sc.left=-w;sc.right=w;sc.top=w;sc.bottom=-w;sc.far=170;sc.updateProjectionMatrix();
 sets[n].up(n,u,c);R.render(W,cam);
 const ti=n=='hook'?'もしも<b>単位</b>が<br>コンビニで<br><b>買えたら？</b>':n=='out'?'今日<b>何円分</b>寝た？':'';let pi='';
 if(PC[n]){const[a,b,k]=PC[n];pi=pill('卒業まであと',round(mx(a,b,eo((u-k(c))/.6))),'単位')}else if(n=='calc')pi=u>c.n9e-1.45?pill('1単位 約','17,000','円'):pill('卒業まであと','124','単位');else if(n=='clas')pi=pill('授業1回 約','2,300','円');
 $('ti').innerHTML=ti;$('ti').style.transform=n=='hook'?`scale(${1+.04*(1-eo(u/.25))})`:`scale(${bk(u/.3)})`;$('ti').style.fontSize=n=='out'?'92px':'';$('pi').innerHTML=pi;$('pi').style.transform=`scale(${bk((u+.08)/.25)})`;
 const cp=TL.caps.findLast(q=>t>=q[0]&&t<q[1]),col=cp&&({h:'#ffe45c',g:'#ffb27a',f:'#ffb3dc',c:'#9dffc4'}[cp[3]]||'#fff');$('ca').innerHTML=cp&&n!='hook'&&n!='out'?`<div class=ol style="color:${col};transform:scale(${bk((t-cp[0]+.05)/.14)})">${cp[2]}</div>`:'';
 $('no').innerHTML=NOTE[n]||'';$('no').style.fontSize=n=='out'?'25px':'30px';$('fl').style.opacity=i?.55*(1-cl(u/.1)):0};
render(0);window.ok=1;
