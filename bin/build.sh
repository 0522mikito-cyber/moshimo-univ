#!/bin/bash
# 使い方: bin/build.sh 003_xxx voice|preview|render
#  voice  = 声を作り、読みと時間割を表示   preview = 確認用の一覧画像   render = 本番書き出し＋検査
set -e; cd "$(dirname "$0")/.."; K=$PWD; E=$1; M=$2; C=${STUDIO_CACHE:-$HOME/.studio}; W=$C/build/$E; [ -d "episodes/$E" ] || { echo "episodes/$E がない"; exit 1; }
mkdir -p "$W/vo"; cp engine/* "episodes/$E"/* "$W/"; cp -n "$C"/three/build/three.{module,core}.js "$W/" 2>/dev/null || true; ln -sfn "$C/dela-gothic-one" "$W/dela"; ln -sfn "$C/noto-sans-jp" "$W/noto"; cd "$W"
case $M in
voice) curl -s -m 2 127.0.0.1:50021/version >/dev/null || { (cd "$C/voicevox" && exec setsid ./run --host 127.0.0.1 --port 50021 --cpu_num_threads 4) </dev/null >"$C/vv.log" 2>&1 & for i in $(seq 40); do curl -s -m 2 127.0.0.1:50021/version >/dev/null && break; sleep 2; done; }
  python3 tts.py lines.json vo; python3 tl.py;;
preview|render) python3 -m http.server 8123 --bind 127.0.0.1 >/dev/null 2>&1 & H=$!; trap 'kill $H' EXIT; sleep 1
  if [ $M = preview ]; then rm -f s*.jpg; node r.js s "$(python3 -c "import json;print(','.join('%.2f'%(a+(b-a)*k) for _,a,b,_ in json.load(open('tl.json'))['scenes'] for k in(.12,.5,.88)))")"; ffmpeg -v error -y -i s%02d.jpg -vf scale=250:-1,tile=9x5 -frames:v 1 sheet.png; echo "$W/sheet.png"
  else rm -rf f; python3 audio.py; node r.js all | tee r.log; ! grep -q ERR r.log
    ffmpeg -v error -y -framerate 30 -i f/%04d.jpg -i a.wav -vf scale=out_range=tv:out_color_matrix=bt709,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 20 -maxrate 6M -bufsize 12M -preset fast -af "loudnorm=I=-15:TP=-2.5,aresample=48000" -c:a aac -b:a 160k -movflags +faststart -t "$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])")" "$K/out/$E.mp4"; rm -rf f; cd "$K"; python3 bin/check.py "$E"; fi;;
*) echo "voice / preview / render のどれか"; exit 1;; esac
