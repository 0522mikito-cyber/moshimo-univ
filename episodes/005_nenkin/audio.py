exec(open('audio_base.py').read())
c=lambda s,k:sc[s][0]+sc[s][2][k];E=lambda s:sc[s][1]
music(0,E('rule'));music(A('gift',0),c('gift','h3')-.3,1);music(A('grow',0),E('grow'),2,2);music(A('clas',0),E('clas'),3);music(A('card',0),E('card'),0);music(A('ten',0),E('ten'),-2);music(A('old',0),E('old'),5,2);music(A('out',0),tl['dur'],0)
for s in sc:
    if s!='hook':add(fx,A(s,-.12),whoosh(.4),.55)
def cd(t,m=(72,76,79,84)):
    for i,x in enumerate(m):add(fx,t+i*.08,ding(x),.08)
def pop(t):add(fx,t,noise(.12,35),.16);add(fx,t,thud(),.6);cd(t+.05,(84,88,91))
pop(.02);pop(.75);add(fx,.1,cheer(1.6),.12)
t=c('rule','n2e')-1.05;cd(t-.75,(79,75));add(fx,t,slide(200,420,.35),.1);add(fx,t+.1,thud(),.7);pop(c('rule','g2')-.1);add(fx,c('rule','g2'),cheer(1.4),.14)
t=c('gift','n3')+(c('gift','n3e')-c('gift','n3'))*.3;add(fx,t,boing(220),.15);cd(t+.1);add(fx,c('gift','n3e')-.9,thud(),1.0)
for i in range(3):add(fx,c('gift','h3')-.4+i*.14,pluck(60-i*2,.25,10),.12)
for i in range(12):
    x=c('grow','n4')+.9+(i-1)*.4 if i<3 else c('grow','n5')+(i-3)*.1
    if i:add(fx,x,slide(380+i*50,760+i*70,.12),.08);add(fx,x,thud(),.35)
add(fx,c('grow','h5')-.15,boing(140),.12)
for i in range(4):add(fx,A('clas',.25+i*.3),ding(83+i%2*3,9),.05)
add(fx,c('clas','g6')-.2,boing(130),.13)
cd(A('card',.05),(76,79,84,88));add(fx,c('card','n7'),thud(),.8);cd(c('card','n7')+.05);add(fx,c('card','n7e')-1.3,slide(1200,300,.5),.08);add(fx,c('card','g7')-.1,ding(67,3),.1)
for i in range(1,10):add(fx,c('ten','n8')+1.4+2.4*i/9.99,ding(80+i,14),.08)
add(fx,c('ten','n8')+3.6,thud(),.9)
for i in range(8):add(fx,A('old',.1+i*.13),slide(500+i*60,560+i*60,.1),.05)
add(fx,c('old','g9')-.1,thud(),.8);cd(c('old','g9')-.05)
for i in range(16):add(fx,c('old','g9')+i*.17,ding(88+i%4,12),.04)
pop(c('old','h9')-.1);add(fx,c('old','h9'),cheer(1.6),.18)
cd(A('out',.1))
for i in range(4):add(fx,A('out',1.9)+i*.22,pluck(76+i*2,.15,16),.1)
exec(open('audio_mix.py').read())
