"""Cut the loader car and wheel out of their black backgrounds.

The car body is near-black, so a plain flood fill leaks into it. Instead we
threshold the visible edges, close the gaps, fill everything enclosed by the
silhouette, then shrink back and feather the edge.
"""
from PIL import Image, ImageFilter, ImageDraw, ImageChops

def silhouette(src, dst, thresh=16, grow=21, max_w=1920):
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    lum = im.convert("L").point(lambda p: 255 if p > thresh else 0)
    pad = grow * 2
    canvas = Image.new("L", (im.width + pad * 2, im.height + pad * 2), 0)
    canvas.paste(lum, (pad, pad))
    closed = canvas.filter(ImageFilter.MaxFilter(grow))
    ImageDraw.floodfill(closed, (0, 0), 128)          # mark outside
    inside = closed.point(lambda p: 0 if p == 128 else 255)
    inside = inside.filter(ImageFilter.MinFilter(grow))  # shrink back
    inside = inside.crop((pad, pad, pad + im.width, pad + im.height))
    # keep real edge detail: union with the thresholded pixels, then feather
    alpha = ImageChops.lighter(inside, lum.filter(ImageFilter.MaxFilter(3)))
    alpha = alpha.filter(ImageFilter.GaussianBlur(1.2))
    im.putalpha(alpha)
    im = im.crop(alpha.getbbox())
    im.save(dst, "WEBP", quality=88)
    print(dst, im.size)

silhouette("assets/raw/A1-car-master.webp", "public/img/car-cutout.webp")

# Wheel: crop to the tyre's bounding circle so it spins around its true centre.
w = Image.open("assets/raw/A2-wheel.webp").convert("RGB")
box = w.convert("L").point(lambda p: 255 if p > 14 else 0).getbbox()
cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
r = max(box[2] - box[0], box[3] - box[1]) / 2
w = w.crop((round(cx - r), round(cy - r), round(cx + r), round(cy + r))).resize((640, 640), Image.LANCZOS)
mask = Image.new("L", (640 * 4, 640 * 4), 0)
ImageDraw.Draw(mask).ellipse((0, 0, 640 * 4 - 1, 640 * 4 - 1), fill=255)
w.putalpha(mask.resize((640, 640), Image.LANCZOS))
w.save("public/img/wheel-cutout.webp", "WEBP", quality=88)
print("public/img/wheel-cutout.webp", w.size, "from", box)
