# Pearl-white version of the car cutout (used by the loader and footer). Run from repo root.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
im=Image.open('public/img/car-cutout.webp').convert('RGBA')
a=np.asarray(im).astype(np.float32)
rgb=a[...,:3]; W,H=im.size
mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/(mx+1)
v=rgb.mean(-1)
# keep mask: wheels, glass, saturated (orange/red), so they stay as-is
keep=Image.new('L',(W,H),0); d=ImageDraw.Draw(keep)
r=0.1563*W/2*1.02
for cx,cy in [(0.1977*W,0.6895*H),(0.785*W,0.692*H)]: d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=255)
d.polygon([(535,98),(700,42),(1060,46),(1235,128),(1200,150),(1100,152),(760,140),(565,118)],fill=255)
keep=np.asarray(keep.filter(ImageFilter.GaussianBlur(4))).astype(np.float32)/255
chroma=mx-mn
satm=np.clip((chroma-35)/30,0,1)*np.clip((sat-0.3)/0.2,0,1)
satm=np.asarray(Image.fromarray((satm*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)/255
body=np.clip(1-np.maximum(keep,satm),0,1)[...,None]
# black paint -> pearl white: lift and compress, keep shading
nv=np.clip(150+1.5*v,0,255)
pearl=np.stack([nv*0.985,nv*0.98,nv*0.96],-1)
# darken deep shadow zones a bit for form (very low original v near bottom edges)
yy=np.linspace(0,1,H)[:,None,None]
pearl=pearl*(1.0-0.22*np.clip((yy-0.55)/0.45,0,1))
out=rgb*(1-body)+pearl*body
a[...,:3]=out
Image.fromarray(a.astype(np.uint8)).save('public/img/car-cutout-white.webp',quality=88,method=6)
bg=Image.new('RGBA',im.size,(0,0,0,255)); bg.alpha_composite(Image.fromarray(a.astype(np.uint8)))

