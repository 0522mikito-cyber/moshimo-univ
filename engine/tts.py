import json,sys,io,wave,urllib.request as u,urllib.parse as q,numpy as np
U='http://127.0.0.1:50021/'
def syn(text,sp,speed,out,pitch=0,inton=1.2):
    a=json.load(u.urlopen(u.Request(U+'audio_query?'+q.urlencode({'text':text,'speaker':sp}),method='POST')))
    a.update(speedScale=speed,pitchScale=pitch,intonationScale=inton,prePhonemeLength=.02,postPhonemeLength=.05,outputSamplingRate=48000,outputStereo=False,pauseLengthScale=.6)
    w=u.urlopen(u.Request(U+f'synthesis?speaker={sp}',data=json.dumps(a).encode(),headers={'Content-Type':'application/json'})).read()
    open(out,'wb').write(w);f=wave.open(io.BytesIO(w));return f.getnframes()/f.getframerate(),a['kana']
if __name__=='__main__':
    D={}
    for id,sp,sd,inn,t in json.load(open(sys.argv[1])):
        d,k=syn(t,sp,sd,f'{sys.argv[2]}/{id}.wav',0,inn);D[id]=round(d,3);print(id,round(d,2),k)
    json.dump(D,open(sys.argv[2]+'/dur.json','w'))
