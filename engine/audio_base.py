# 効果音・BGM・声の部品。episodes/*/audio.py から exec で読み込む
import sys,json
import numpy as np,wave,json
sr=48000;D=json.load(open('tl.json'))['dur']+.02;n=int(sr*D);rng=np.random.default_rng(3)
T0=[0,4.2,12.4,20.4,28.0];bgm=np.zeros(n+sr*3);fx=np.zeros(n+sr*3)
def add(o,t,s,g):
    i=int(t*sr);s=s[:max(0,len(o)-i)];o[i:i+len(s)]+=s*g
T=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def ph(f):return 2*np.pi*np.cumsum(f)/sr
def pluck(m,d=.3,dec=11):
    t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)/k**1.6 for k in(1,2,3,4))*np.exp(-t*dec)*np.minimum(1,t*400)
def tuba(m):
    t=T(.26);f=hz(m);return np.tanh(1.6*sum(np.sin(2*np.pi*f*k*t)/k for k in(1,2,3)))*np.exp(-t*7)*np.minimum(1,t*90)
def noise(d,dec):t=T(d);return rng.normal(size=len(t))*np.exp(-t*dec)
def hi(x):return np.diff(x,prepend=0)
def lo(x,k):return np.convolve(x,np.ones(k)/k,'same')
tl=json.load(open('tl.json'));vo=np.zeros(n+sr*3)
def wav(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
for id,t in tl['clips']:
    x=wav(f'vo/{id}.wav');x=x/np.sqrt(np.mean(x[abs(x)>.02]**2))*.16;add(vo,t,x,1)
sc={x[0]:(x[1],x[2],x[3]) for x in tl['scenes']};A=lambda s,u:sc[s][0]+u
def whoosh(d=.5):t=T(d);return lo(rng.normal(size=len(t)),20)*np.sin(np.pi*t/d)**2
def boing(f0=180):t=T(.45);return np.sin(ph(f0*(1+1.1*t/.45)+f0*.25*np.sin(2*np.pi*17*t)))*np.exp(-t*6)
def slide(a,b,d):t=T(d);return np.sin(ph(a*(b/a)**(t/d)))*np.sin(np.pi*t/d)**.4
def thud():t=T(.4);return np.sin(ph(50+140*np.exp(-t*30)))*np.exp(-t*9)+lo(noise(.4,25),6)*.6
def ding(m,dec=5):t=T(.9);f=hz(m);return(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*dec)
def beep(f,d):t=T(d);return np.tanh(3*np.sin(2*np.pi*f*t))*np.minimum(1,(d-t)*200)
def cheer(d):
    t=T(d);x=np.zeros(len(t))
    for i in range(40):f=180+rng.random()*420;x+=np.tanh(2*np.sin(ph(f*(1+.15*np.sin(2*np.pi*(2+3*rng.random())*t+i)))))*rng.random()
    return (lo(x,10)/8+lo(rng.normal(size=len(t)),5)*.5)*np.sin(np.pi*np.minimum(1,t/d))**.5
# BGM: 場面が進むほど半音ずつ上がる
bt=60/126
def music(a,b,k0=0,dens=1):
    k=0
    while a+k*bt/2<b-.03:
        t=a+k*bt/2;r,c=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])][(k//8)%4];tr=k0
        if k%2==0:add(bgm,t,tuba(r+tr+(7 if k%8==4 else 0)),.2)
        else:
            for m in c:add(bgm,t,pluck(m+12+tr,.18,20),.055)
        if k%4==2:add(bgm,t,hi(noise(.16,28)),.05)
        if dens>1 or k%2:add(bgm,t,hi(noise(.05,70)),.035)
        m=[69,None,72,76,None,74,72,None,69,None,72,77,None,76,74,None,72,None,76,79,None,76,74,None,71,74,None,71,67,None,71,None][k%32]
        if m:add(bgm,t,pluck(m+tr,.3,11),.12)
        k+=1
    i=int(b*sr);bgm[i:]=0;f=int(.01*sr);bgm[i-f:i]*=np.linspace(1,0,f)
