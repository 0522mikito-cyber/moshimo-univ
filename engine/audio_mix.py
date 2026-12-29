# 声を優先して混ぜ、a.wav に書き出す
env=np.convolve(np.abs(vo),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env/.05,0,1)
o=(bgm*.62*duck+fx*.7*(1-.35*np.clip(env/.05,0,1))+vo*1.75)[:n];o=np.tanh(o*1.15);o*=.8/abs(o).max()
w=wave.open('a.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
r=lambda z:20*np.log10(np.sqrt(np.mean(z[:n][env[:n]>.01]**2))+1e-9);print('voice vs rest dB',round(r(vo*1.75)-r(bgm*.62*duck+fx*.7),1),'dur',n/sr)
