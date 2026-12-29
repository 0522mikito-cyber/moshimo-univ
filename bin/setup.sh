#!/bin/bash
# 新しい環境で1回だけ：音声エンジン・フォント・3Dライブラリを公式配布元から取得
set -e; cd "$(dirname "$0")/.."; C=${STUDIO_CACHE:-$HOME/.studio}; mkdir -p "$C"; echo '*' > "$C/.gitignore"
for p in three@0.188.0 @fontsource/dela-gothic-one@6.0.1 @fontsource/noto-sans-jp@6.0.1; do n=$(basename "${p%@*}"); [ -d "$C/$n" ] || (T=$(mktemp -d); cd "$T"; npm pack -s "$p" >/dev/null; mkdir x; tar xzf ./*.tgz -C x; mv x/package "$C/$n"); done
[ -x "$C/voicevox/run" ] || python3 - "$C" <<'PY'
import json,sys,subprocess,urllib.request as u,hashlib,os
C=sys.argv[1];R='voicevox/voicevox_engine';D='sha256:0f4cdca5bf89c1b163725878cd17876c02bcdeac01c525d3c58bf7c00f61a4fd'
tok=json.load(u.urlopen(f'https://auth.docker.io/token?service=registry.docker.io&scope=repository:{R}:pull'))['token']
B=f'https://registry-1.docker.io/v2/{R}/';m=json.load(u.urlopen(u.Request(B+'manifests/'+D,headers={'Authorization':'Bearer '+tok,'Accept':'application/vnd.oci.image.manifest.v1+json'})))
l=max(m['layers'],key=lambda x:x['size']);f=C+'/vv.tgz'
subprocess.run(['curl','-sSL','--fail','--retry','4','-H','Authorization: Bearer '+tok,'-o',f,B+'blobs/'+l['digest']],check=True)
assert hashlib.file_digest(open(f,'rb'),'sha256').hexdigest()==l['digest'][7:],'破損'
os.makedirs(C+'/x',exist_ok=True);subprocess.run(['tar','xzf',f,'-C',C+'/x','--no-same-owner'],check=True);os.rename(C+'/x/opt/voicevox_engine',C+'/voicevox');os.remove(f)
PY
echo "準備OK: $C"
