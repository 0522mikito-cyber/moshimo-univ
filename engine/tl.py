# scenes.py の S（場面と声の並び）と声の長さから tl.json を作る
import json
from scenes import S
d=json.load(open('vo/dur.json'));t=0;o={'scenes':[],'clips':[],'caps':[]}
for n,cs,tail in S:
    s=t;c={}
    for id,g,ch in cs:
        t+=g;a=t;o['clips'].append([id,round(a,3)]);c[id]=round(a-s,3);c[id+'e']=round(a-s+d[id],3);w=sum(map(len,ch));b=a
        for x in ch:e=b+d[id]*len(x)/w;o['caps'].append([round(b,3),round(e,3),x,id[0]]);b=e
        o['caps'][-1][1]=round(b+.25,3);t=a+d[id]
    t=round((t+tail)*30)/30;o['scenes'].append([n,round(s,4),round(t,4),c])
o['dur']=round(t,4);json.dump(o,open('tl.json','w'),ensure_ascii=False)
for x in o['scenes']:print(x)
print('尺',o['dur']);assert 15<=o['dur']<=58,'尺は15〜58秒にする'
