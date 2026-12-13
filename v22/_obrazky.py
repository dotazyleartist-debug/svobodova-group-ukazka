# v21 krok 2: WebP varianty fotek (srcset) a ikony z wordmarku. Spuštění z kořene repa: python v22/_obrazky.py
from PIL import Image, ImageDraw, ImageFont
import os, glob
OUT = "v22/img"
for f in glob.glob("media/*.jpg"):
    n = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert("RGB")
    ws = sorted({w for w in (480, 800, 1200, 1600) if w < im.width} | {min(im.width, 1600)})
    for ww in ws:  # název nese skutečnou šířku (pro srcset)
        r = im.resize((ww, round(im.height * ww / im.width)), Image.LANCZOS)
        r.save(f"{OUT}/{n}-{ww}.webp", "WEBP", quality=76, method=6)
# ikony: „S.“ jako favicon.svg (tmavý čtverec, bílé S, zelená tečka)
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 1)
def icon(px, pad=0):
    s = px * 4
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    k = s / 64
    if pad: d.rectangle([0, 0, s, s], fill="#0E0F0F")
    else: d.rounded_rectangle([0, 0, s - 1, s - 1], radius=14 * k, fill="#0E0F0F")
    fn = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", int(38 * k * (0.82 if pad else 1)))
    cx, cy = (27 if not pad else 28) * k, 46 * k
    d.text((cx, cy), "S", font=fn, fill="#FFFFFF", anchor="ms")
    r = 5 * k * (0.82 if pad else 1); dx, dy = (46 if not pad else 44) * k, (42 if not pad else 41) * k
    d.ellipse([dx - r, dy - r, dx + r, dy + r], fill="#3DD6A0")
    return im.resize((px, px), Image.LANCZOS)
icon(32).save(f"{OUT}/favicon-32.png"); icon(180, 1).save(f"{OUT}/apple-touch-icon.png")
icon(192, 1).save(f"{OUT}/icon-192.png"); icon(512, 1).save(f"{OUT}/icon-512.png")
icon(48).save(f"{OUT}/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("ok", len(os.listdir(OUT)))
