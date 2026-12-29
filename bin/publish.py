"""Instagram公式APIでリールを1本投稿する。1日1本まで（日本時間）、二重投稿しない。
  python3 bin/publish.py [--dry-run|--no-publish]
トークンは書かない。環境のネットワークシークレットが通信時に付ける。動画は公開リポジトリのURLからInstagramが取りに来る。"""
import json,os,subprocess,sys,time,datetime as dt
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from check import check,K
A=os.environ.get('IG_BASE','https://graph.facebook.com/v27.0');Q=K+'/queue.json';JST=dt.timezone(dt.timedelta(hours=9));WAIT=float(os.environ.get('IG_WAIT','10'))
def api(path,post=None):
    c=['curl','-sS','-m','60','-H','Authorization: Bearer placeholder',f'{A}/{path}']
    for k,v in (post or {}).items():c+=['--data-urlencode',f'{k}={v}']
    r=subprocess.run(c,capture_output=True,text=True)
    try:j=json.loads(r.stdout)
    except ValueError:sys.exit('接続できない: '+(r.stdout+r.stderr)[:300])
    if 'error' in j:raise RuntimeError(json.dumps(j['error'],ensure_ascii=False)[:400])
    return j
def save(q):
    json.dump(q,open(Q+'.tmp','w'),ensure_ascii=False,indent=1);os.replace(Q+'.tmp',Q)
def main():
    q=json.load(open(Q));today=dt.datetime.now(JST).date().isoformat()
    if q.get('stop'):sys.exit('停止中（queue.json の stop が true）')
    if q.get('pending'):sys.exit('前回の投稿結果が不明。Instagramで確認し、pending を消してから再開: '+json.dumps(q['pending'],ensure_ascii=False))
    if any(p['date']==today for p in q['posted']):print('今日は投稿済み');return
    if not q['ready']:sys.exit('投稿できる動画がない')
    e=q['ready'][0];b=check(e)
    if b:sys.exit('検査NG '+e+': '+' / '.join(b))
    m=json.load(open(f'{K}/episodes/{e}/meta.json'))
    if '--dry-run' in sys.argv:print('投稿予定:',e,'\n'+m['caption']);return
    repo=q.get('repo') or sys.exit('queue.json に repo（owner/name）がない');sha=subprocess.run(['git','-C',K,'rev-parse','HEAD'],capture_output=True,text=True).stdout.strip()
    pre=subprocess.run(['git','-C',K,'rev-parse','--show-prefix'],capture_output=True,text=True).stdout.strip()
    urls=[f'https://raw.githubusercontent.com/{repo}/{sha}/{pre}out/{e}.mp4',f'https://cdn.jsdelivr.net/gh/{repo}@{sha}/{pre}out/{e}.mp4']
    want=q.get('account') or sys.exit('queue.json に account（ユーザーネーム）がない')
    acc=api('me/assigned_instagram_accounts?fields=id,username&limit=100').get('data',[])   # Unified login（システムユーザートークン）
    me=next((a for a in acc if a.get('username')==want),None) or sys.exit(f'@{want} がトークンにつながっていない。見えるアカウント: '+str([a.get('username') for a in acc]))
    print('アカウント: @'+me['username'])
    # 記録（queue.json）が失われていても二重投稿しないよう、Instagram側の実際の投稿も見る
    norm=lambda t:' '.join((t or '').split())
    for p in api(me['id']+'/media?fields=id,caption,timestamp&limit=50').get('data',[]):
        d=dt.datetime.strptime(p['timestamp'],'%Y-%m-%dT%H:%M:%S%z').astimezone(JST).date().isoformat()
        if norm(p.get('caption'))==norm(m['caption']):
            q['ready'].pop(0);q['posted'].append({'id':e,'date':d,'media_id':p['id']});save(q);sys.exit(f'{e} はすでにInstagramにある（{d}）。投稿済みに直した。まだ今日の投稿がなければ、もう一度実行する')
        if d==today:print('今日はInstagramにすでに投稿がある');return
    if '--no-publish' in sys.argv:print('公開しない試験')
    for u in urls:
        try:c=api(me['id']+'/media',dict(media_type='REELS',video_url=u,caption=m['caption'],share_to_feed='true',is_ai_generated='true'))['id']
        except RuntimeError as x:print('受付失敗',x);continue
        for _ in range(60):
            s=api(c+'?fields=status_code').get('status_code')
            if s!='IN_PROGRESS':break
            time.sleep(WAIT)
        print('処理結果',s)
        if s=='FINISHED':break
    else:sys.exit('動画を受け付けてもらえなかった。投稿はしていない')
    if '--no-publish' in sys.argv:print('試験OK。公開はしていない',c);return
    q['pending']={'id':e,'date':today,'container':c};save(q)   # ここから先で落ちたら自動再投稿しない
    r=api(me['id']+'/media_publish',dict(creation_id=c))
    q.pop('pending');q['ready'].pop(0);q['posted'].append({'id':e,'date':today,'media_id':r['id']});save(q)
    try:print('投稿完了',api(r['id']+'?fields=permalink').get('permalink'))
    except RuntimeError:print('投稿完了',r['id'])
if __name__=='__main__':main()
