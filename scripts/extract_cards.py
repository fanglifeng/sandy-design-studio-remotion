"""Recover moving card textures from a user-supplied local reference (no URLs).
Usage: python scripts/extract_cards.py /absolute/path/reference.mp4
Requires: pip install opencv-python numpy; FFmpeg on PATH.
Keyframes: seconds, top-left, top-right, bottom-right, bottom-left.
Each quadrilateral tracks ONE card. Inset removes its rounded border/background.
"""
import sys, subprocess, tempfile
from pathlib import Path
import cv2, numpy as np

def quad(x1,x2,yt1=100,yt2=100,yb1=314,yb2=314):
 return [[x1,yt1],[x2,yt2],[x2,yb2],[x1,yb1]]
tracks=[
 [(13.1,quad(213,375,123,124,338,341)),(13.35,quad(199,347,104,103,312,316)),(13.6,quad(173,302,108,100,306,313)),(13.85,quad(145,244,113,102,298,310))],
 [(13.1,quad(419,554,128,140,343,338)),(13.35,quad(391,540,102,107,315,312)),(13.6,quad(345,507)),(13.85,quad(284,451)),(14.1,quad(233,391)),(14.35,quad(180,316,106,100,306,314))],
 [(13.85,quad(491,595,103,115,310,298)),(14.1,quad(434,567,100,110,314,303)),(14.35,quad(359,518)),(14.6,quad(290,455)),(14.85,quad(217,370)),(15.1,quad(169,293,109,101,305,313))],
 [(14.6,quad(495,599,104,115,311,300)),(14.85,quad(414,557,100,108,315,308)),(15.1,quad(335,499)),(15.35,quad(247,410)),(15.6,quad(186,325,108,100,307,315)),(15.85,quad(142,233,114,103,299,310))],
 [(15.1,quad(531,617,106,121,309,296)),(15.35,quad(451,578,101,112,313,304)),(15.6,quad(369,524)),(15.85,quad(270,436)),(16.1,quad(199,346,82,77,285,291))],
 [(15.6,quad(555,617,110,128,304,290)),(15.85,quad(476,589,101,115,309,302)),(16.1,quad(389,540,78,81,291,287))],
]
cap=cv2.VideoCapture(sys.argv[1]); fps=cap.get(cv2.CAP_PROP_FPS)
out=Path(__file__).resolve().parents[1]/'public/card-videos';out.mkdir(exist_ok=True)
for i,track in enumerate(tracks):
 frames=[]
 for n in range(round(track[0][0]*fps),round(track[-1][0]*fps)):
  t=n/fps
  j=min(len(track)-2,max(0,np.searchsorted([k[0] for k in track],t)-1))
  t0,p0=track[j];t1,p1=track[j+1]
  q=np.array(p0,np.float32)+(np.array(p1,np.float32)-p0)*((t-t0)/(t1-t0))
  # A conservative inset avoids including any neighbouring card or blue border.
  center=q.mean(axis=0);q=center+(q-center)*np.array([.84,.88])
  cap.set(cv2.CAP_PROP_POS_FRAMES,n);ok,img=cap.read()
  if not ok:raise RuntimeError('Missing source frame')
  mat=cv2.getPerspectiveTransform(q.astype(np.float32),np.array([[0,0],[239,0],[239,319],[0,319]],np.float32))
  frames.append(cv2.warpPerspective(img,mat,(240,320)))
 # Forward/reverse loop preserves moving footage without a hard restart jump.
 frames=frames+frames[-2:0:-1]
 proc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','240x320','-r','30','-i','pipe:0','-an','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(out/f'{i}.mp4')],stdin=subprocess.PIPE)
 for frame in frames:proc.stdin.write(frame.tobytes())
 proc.stdin.close()
 if proc.wait()!=0:raise RuntimeError('Encoding failed')
 print(f'card {i}: {len(frames)} moving frames')
