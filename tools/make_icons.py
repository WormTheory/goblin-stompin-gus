# Draws the app icons (src/icons/icon-192.png and icon-512.png): Gus's face as 32x32 pixel art, scaled up.
# (Run by hand, needs Pillow; the build only copies the PNGs.)
import os
from PIL import Image
N=32
BG=(0x2b,0x1b,0x2e);SK=(0x8f,0x83,0x99);DK=(0x6c,0x61,0x77);BE=(0xcf,0xa3,0xaa);W=(255,250,235);K=(20,14,22);P=(0xb0,0x4a,0x5e);G=(0x7f,0xc2,0x4a)
img=Image.new('RGB',(N,N),BG);px=img.load()
def ell(x,y,cx,cy,rx,ry):return ((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1
for y in range(N):
  for x in range(N):
    c=None
    # ears
    for ex in (9.5,22.5):
      if ell(x,y,ex,8,2.6,2.6):c=DK
      if ell(x,y,ex,8.3,1.3,1.3):c=P
    # head
    if ell(x,y,16,13,9,6.5):c=SK
    # snout, wider and lower
    if ell(x,y,16,20.5,11,6.8):c=BE
    # mouth line and teeth
    if 23<=y<=24 and 8<=x<=23:c=P
    if y==23 and x in (10,11,20,21):c=W
    # nostrils
    for nx in (12.5,19.5):
      if ell(x,y,nx,18,1.3,1.1):c=DK
    # eyes
    for ex in (11.5,20.5):
      if ell(x,y,ex,11.5,1.9,1.9):c=W
      if ell(x,y,ex+.4,11.9,1.0,1.0):c=K
    if c:px[x,y]=c
for s in (192,512):img.resize((s,s),Image.NEAREST).save(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','icons','icon-%d.png')%s,optimize=True)

