#!/bin/sh
# Mix the dry performance with a lower resonant throat layer.
set -eu
ffmpeg -v error -y -i "$1" -filter_complex "[0:a]aformat=channel_layouts=mono,asplit=3[a][b][c];[a]rubberband=pitch=0.81,equalizer=f=3100:t=q:w=1:g=3[clear];[b]rubberband=pitch=0.52,lowpass=f=780,tremolo=f=29:d=0.72,acompressor=threshold=0.06:ratio=3:makeup=2[throat];[c]rubberband=pitch=0.68,bandpass=f=330:w=270,adelay=14[body];[clear][throat][body]amix=inputs=3:weights='1 0.57 0.36':normalize=0,loudnorm=I=-16:TP=-2:LRA=8" -ar 24000 -ac 1 -b:a 64k wechat/audio/elder.mp3
