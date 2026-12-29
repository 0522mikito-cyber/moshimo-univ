// アイコン（正方形・丸く切り抜かれても収まる）
import {T,R,W,cam,hemi,sun,cos,sin,PI,add,bx,cy,sp,G,tex,txt} from './lib.js';
document.querySelectorAll('.o,#fl').forEach(e=>e.remove());R.setSize(1080,1080);cam.aspect=1;cam.fov=30;cam.updateProjectionMatrix();W.background=new T.Color('#ffd52e');hemi.intensity=2.75;sun.intensity=1.15;sun.position.set(-6,12,14);const c=sun.shadow.camera;c.left=c.bottom=-6;c.right=c.top=6;c.updateProjectionMatrix();sun.shadow.normalBias=.02;
const wall=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:'#8a5a00',opacity:.28}));wall.position.z=-1.2;wall.receiveShadow=true;W.add(wall);
const g=G(W,0,-.3,0);g.rotation.set(-.04,.2,-.06);
const sh=(w,h,r)=>{const s=new T.Shape,x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const body=(w,h,r,d,col,z)=>add(g,new T.ExtrudeGeometry(sh(w,h,r),{depth:d,bevelEnabled:false,curveSegments:12}),new T.MeshLambertMaterial({color:col}),0,0,z);
body(4.3,3.3,.42,.34,'#1b1b2f',-.2);const fr=body(4.02,3.02,.3,.02,'#ffffff',.14);fr.material=new T.MeshBasicMaterial({color:'#ffffff'});
const face=tex(1200,900,x=>{x.clearRect(0,0,1200,900);x.fillStyle='#1b1b2f';x.beginPath();x.roundRect(0,0,1200,235,[90,90,0,0]);x.fill();txt(x,'もしも大学',600,125,158,'#fff');
 x.fillStyle='#ffa396';for(const a of[185,1015]){x.beginPath();x.ellipse(a,640,88,66,0,0,7);x.fill()}
 for(const a of[380,820]){x.fillStyle='#1b1b2f';x.beginPath();x.ellipse(a,500,92,108,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(a-28,460,36,0,7);x.fill();x.beginPath();x.arc(a+32,540,17,0,7);x.fill()}
 x.fillStyle='#1b1b2f';x.beginPath();x.moveTo(480,640);x.lineTo(720,640);x.quadraticCurveTo(715,800,600,800);x.quadraticCurveTo(485,800,480,640);x.fill();x.fillStyle='#ff6b57';x.beginPath();x.ellipse(600,768,62,30,0,0,7);x.fill()});
const p=new T.Mesh(new T.PlaneGeometry(4.02,3.015),new T.MeshBasicMaterial({map:face,transparent:true}));p.position.z=.17;g.add(p);
const h=G(g,-.7,1.93,.05);h.rotation.set(.42,.0,.16);cy(h,.72,.8,.5,'#23263f',0,.08,0,10);const b=bx(h,1.75,.14,1.75,'#2f3355',0,.4,0);b.rotation.y=PI/4;sp(h,.1,'#d8342b',0,.5,0,1);
const t=G(h,0,.49,0);const l=bx(t,1.1,.05,.07,'#d8342b',.52,0,.12);l.rotation.y=-.2;bx(t,.07,.62,.07,'#d8342b',1.06,-.3,.24);cy(t,.07,.15,.36,'#d8342b',1.06,-.75,.24,7);
[[-1,-2.0,.5],[1,2.0,-.35]].forEach(([q,x,r])=>{const a=G(g,x,-.35,0);a.rotation.z=q>0?2.35:-.75;cy(a,.1,.1,.75,'#1b1b2f',0,-.22,0,8);sp(a,.25,'#fff',0,-.66,0,2)});
cam.position.set(-.05,.1,11.9);cam.lookAt(-.05,.1,0);R.render(W,cam);window.ok=1;
