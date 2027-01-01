#!/bin/bash
# Turns a 1080x1080 post image into a 12-second vertical YouTube Short (1080x1920) with a slow zoom.
# Usage: social/make_video.sh in.png out.mp4
set -e
ffmpeg -y -loglevel error -loop 1 -framerate 30 -t 12 -i "$1" -f lavfi -t 12 -i anullsrc=r=44100:cl=stereo -filter_complex "\
[0:v]split[a][b];\
[a]scale=1920:1920,boxblur=40:5,eq=brightness=-0.25,crop=1080:1920[bg];\
[b]scale=2160:2160,zoompan=z='min(1+0.0008*on,1.15)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=360:s=1000x1000:fps=30[fg];\
[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]" \
 -map "[v]" -map 1:a -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 96k -shortest -movflags +faststart "$2"
