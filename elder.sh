#!/bin/sh
set -eu
ffmpeg -v error -y -i "$1" -af loudnorm=I=-16:TP=-2:LRA=8 -ar 24000 -ac 1 -b:a 64k wechat/audio/elder.mp3
