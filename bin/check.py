"""投稿前の自動検査。1つでも外れたら投稿しない。"""
import json,subprocess,sys,os,re,datetime as dt
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def check(e):
    f=f'{K}/out/{e}.mp4';bad=[]
    if not os.path.exists(f):return ['動画がない']
    p=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f],capture_output=True,text=True).stdout)
    v=[s for s in p['streams'] if s['codec_type']=='video'][0];d=float(p['format']['duration'])
    if (v['width'],v['height'],v['codec_name'])!=(1080,1920,'h264'):bad.append('映像の形式')
    if not 15<=d<=59:bad.append(f'尺 {d}秒')
    if int(p['format']['size'])>45e6:bad.append('容量')
    if not any(s['codec_name']=='aac' for s in p['streams']):bad.append('音がない')
    else:
        x=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr;m=float(re.search(r'mean_volume: (\S+)',x)[1])
        if not -24<m<-9:bad.append(f'音量 {m}dB')
    m=json.load(open(f'{K}/episodes/{e}/meta.json'))
    if 'VOICEVOX:' not in m['caption']:bad.append('声のクレジット')
    if len(m['caption'])>2200 or m['caption'].count('#')>30:bad.append('文章の長さ')
    if 'facts' not in m:bad.append('facts がない（事実を使わないなら空の配列にする）')
    for x in m.get('facts',[]):
        if not x.get('url','').startswith('http'):bad.append('出典なし: '+x['claim'])
        elif (dt.date.today()-dt.date.fromisoformat(x['checked'])).days>14:bad.append('確認が古い: '+x['claim'])
    return bad
if __name__=='__main__':
    b=check(sys.argv[1]);print('NG: '+' / '.join(b) if b else 'OK 検査合格');sys.exit(bool(b))
