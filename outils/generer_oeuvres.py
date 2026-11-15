"""Generateur d'illustrations picturales originales (huile simulee) pour la maquette."""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = sys.argv[1]

def hexc(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def noise_field(w, h, scale, seed):
    rng = np.random.default_rng(seed)
    small = rng.random((max(2, h // scale), max(2, w // scale)))
    im = Image.fromarray((small * 255).astype('uint8')).resize((w, h), Image.BICUBIC)
    return np.asarray(im).astype('float32') / 255.0

def warp(img, amp, scale, seed):
    w, h = img.size
    a = np.asarray(img).astype('float32')
    nx = (noise_field(w, h, scale, seed) - .5) * 2 * amp
    ny = (noise_field(w, h, scale, seed + 7) - .5) * 2 * amp
    yy, xx = np.mgrid[0:h, 0:w]
    sx = np.clip(xx + nx, 0, w - 1).astype(int); sy = np.clip(yy + ny, 0, h - 1).astype(int)
    return Image.fromarray(a[sy, sx].astype('uint8'))

def paint(target, seed, passes=((46, 2600), (28, 6000), (16, 12000), (8, 16000), (4, 9000)), jitter=13, curl=1.0):
    random.seed(seed); np.random.seed(seed)
    w, h = target.size
    T = np.asarray(target.filter(ImageFilter.GaussianBlur(3))).astype('float32')
    lum = T.mean(axis=2)
    gy, gx = np.gradient(Image.fromarray(lum.astype('uint8')).filter(ImageFilter.GaussianBlur(9)))
    gy = np.asarray(gy); gx = np.asarray(gx)
    flow = math.pi * .25 + (noise_field(w, h, 420, seed + 3) - .5) * math.pi * 1.1 * curl
    canvas = target.filter(ImageFilter.GaussianBlur(18)).convert('RGBA')
    d = ImageDraw.Draw(canvas, 'RGBA')
    for size, count in passes:
        k = (w * h) / (1600 * 2000)
        for _ in range(int(count * k)):
            x = random.uniform(0, w - 1); y = random.uniform(0, h - 1)
            c = T[int(y), int(x)]
            lo = random.gauss(0, jitter); col = tuple(int(max(0, min(255, c[i] + lo + random.gauss(0, jitter * .35)))) for i in range(3))
            pts = [(x, y)]
            L = random.uniform(1.5, 4.5) * size
            steps = 4
            for s in range(steps):
                ix, iy = int(min(w - 1, max(0, pts[-1][0]))), int(min(h - 1, max(0, pts[-1][1])))
                g = math.hypot(gx[iy, ix], gy[iy, ix])
                if g > 1.2:
                    ang = math.atan2(gy[iy, ix], gx[iy, ix]) + math.pi / 2
                else:
                    ang = flow[iy, ix]
                pts.append((pts[-1][0] + math.cos(ang) * L / steps, pts[-1][1] + math.sin(ang) * L / steps))
            a = random.randint(150, 235)
            width = max(2, int(size * random.uniform(.5, 1.0)))
            d.line(pts, fill=col + (a,), width=width, joint='curve')
            # reflet de matiere
            if size > 6 and random.random() < .25:
                hl = tuple(min(255, v + 28) for v in col)
                d.line(pts[:3], fill=hl + (90,), width=max(1, width // 3))
    img = canvas.convert('RGB')
    # grain de toile
    n = (np.random.default_rng(seed).normal(0, 7, (h, w, 1))).astype('float32')
    weave = (np.sin(np.arange(w) * 1.9)[None, :, None] * np.sin(np.arange(h) * 1.9)[:, None, None]) * 4
    a = np.clip(np.asarray(img).astype('float32') + n + weave, 0, 255).astype('uint8')
    return Image.fromarray(a)

# ---------- compositions ----------
def comp_village(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#3d6f8a')); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w, h * .35], fill=hexc('#7fa6b5'))
    d.ellipse([w * .55, h * .05, w * 1.2, h * .32], fill=hexc('#c9d6cf'))
    d.polygon([(0, h * .42), (w * .4, h * .3), (w, h * .45), (w, h), (0, h)], fill=hexc('#4f6b2c'))
    d.polygon([(0, h * .62), (w * .5, h * .5), (w, h * .6), (w, h), (0, h)], fill=hexc('#8a4a22'))
    rnd = random.Random(s)
    for i in range(11):
        x = rnd.uniform(.02, .78) * w; y = rnd.uniform(.4, .72) * h; bw = rnd.uniform(.1, .18) * w
        col = rnd.choice(['#b5281c', '#d9a441', '#efe2c4', '#c6542b', '#e8d7b0'])
        d.polygon([(x, y), (x + bw, y - bw * .25), (x + bw * 1.05, y + bw * .8), (x + .05 * bw, y + bw)], fill=hexc(col))
        d.polygon([(x - 5, y), (x + bw * .5, y - bw * .6), (x + bw + 5, y - bw * .25)], fill=hexc('#7a1f16'))
    d.polygon([(w * .7, h), (w * .78, h * .55), (w * .86, h)], fill=hexc('#1e3b1c'))
    d.ellipse([w * .62, h * .35, w * .98, h * .65], fill=hexc('#24481f'))
    return warp(im, 28, 260, s)

def comp_bouquet(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#b42a1f')); d = ImageDraw.Draw(im)
    d.rectangle([0, h * .7, w, h], fill=hexc('#5a2a1c'))
    d.polygon([(0, h * .72), (w, h * .66), (w, h * .72), (0, h * .8)], fill=hexc('#e9dcc3'))
    d.ellipse([w * .36, h * .5, w * .64, h * .76], fill=hexc('#efe9dc'))
    d.rectangle([w * .43, h * .44, w * .57, h * .56], fill=hexc('#e2d9c6'))
    rnd = random.Random(s)
    for i in range(38):
        cx = w * .5 + rnd.gauss(0, w * .16); cy = h * .3 + rnd.gauss(0, h * .1); r = rnd.uniform(.03, .07) * w
        col = rnd.choice(['#f2c14e', '#f6f1e4', '#d63c2f', '#2f5d8a', '#e98a2a', '#f4b8c2', '#2e5a2b'])
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=hexc(col))
    d.ellipse([w * .7, h * .7, w * .85, h * .8], fill=hexc('#e2a33a'))
    return warp(im, 35, 180, s)

def comp_portrait(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#a8582f')); d = ImageDraw.Draw(im)
    d.rectangle([w * .62, 0, w, h], fill=hexc('#6d3b26'))
    d.polygon([(w * .18, h), (w * .3, h * .66), (w * .7, h * .66), (w * .84, h)], fill=hexc('#22406b'))
    d.polygon([(w * .4, h * .66), (w * .5, h * .78), (w * .6, h * .66)], fill=hexc('#efe6d6'))
    d.rectangle([w * .45, h * .45, w * .55, h * .7], fill=hexc('#d79a6f'))
    d.ellipse([w * .33, h * .1, w * .67, h * .55], fill=hexc('#1c1714'))
    d.ellipse([w * .37, h * .17, w * .63, h * .53], fill=hexc('#e0a77b'))
    d.ellipse([w * .41, h * .3, w * .48, h * .33], fill=hexc('#3a5a6a'))
    d.ellipse([w * .52, h * .3, w * .59, h * .33], fill=hexc('#3a5a6a'))
    d.line([(w * .5, h * .31), (w * .48, h * .42), (w * .51, h * .43)], fill=hexc('#a8673f'), width=int(w * .012))
    d.ellipse([w * .46, h * .45, w * .54, h * .48], fill=hexc('#a8382a'))
    return warp(im, 10, 200, s)

def comp_nuit(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#16264f')); d = ImageDraw.Draw(im)
    d.rectangle([0, h * .55, w, h], fill=hexc('#24305e'))
    d.ellipse([w * .64, h * .08, w * .86, h * .25], fill=hexc('#f3d36b'))
    rnd = random.Random(s)
    for i in range(9):
        x = i * w / 8 - 40; bw = rnd.uniform(.1, .16) * w; top = h * rnd.uniform(.5, .62)
        d.rectangle([x, top, x + bw, h], fill=hexc(rnd.choice(['#5d3b7a', '#2f6b5a', '#8c2d3a', '#3b4f8f'])))
        d.polygon([(x - 8, top), (x + bw / 2, top - bw * .5), (x + bw + 8, top)], fill=hexc('#1a1530'))
        d.rectangle([x + bw * .35, top + bw * .3, x + bw * .6, top + bw * .6], fill=hexc('#f0c75a'))
    d.ellipse([w * .15, h * .22, w * .55, h * .38], fill=hexc('#c8322a'))
    d.ellipse([w * .48, h * .2, w * .58, h * .3], fill=hexc('#e9cba5'))
    d.polygon([(w * .2, h * .34), (w * .05, h * .44), (w * .3, h * .38)], fill=hexc('#2c7a63'))
    return warp(im, 25, 220, s)

def comp_platanes(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#d8b65a')); d = ImageDraw.Draw(im)
    d.rectangle([0, h * .62, w, h], fill=hexc('#a46a2c'))
    d.polygon([(w * .3, h), (w * .48, h * .62), (w * .52, h * .62), (w * .7, h)], fill=hexc('#d9c99c'))
    for x in (.12, .34, .66, .88):
        d.polygon([(w * x - 30, h), (w * x - 8, h * .2), (w * x + 8, h * .2), (w * x + 30, h)], fill=hexc('#4c3a2a'))
        d.ellipse([w * (x - .16), h * .02, w * (x + .16), h * .42], fill=hexc('#3f6b2e'))
        d.ellipse([w * (x - .1), h * .08, w * (x + .12), h * .3], fill=hexc('#6f9a3a'))
    return warp(im, 40, 220, s)

def comp_fenetre(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#2e5f6e')); d = ImageDraw.Draw(im)
    d.rectangle([w * .3, h * .12, w * .78, h * .62], fill=hexc('#8fc0cf'))
    d.rectangle([w * .3, h * .45, w * .78, h * .62], fill=hexc('#2f7a92'))
    d.line([(w * .54, h * .12), (w * .54, h * .62)], fill=hexc('#f1e6cf'), width=int(w * .02))
    d.rectangle([w * .26, h * .1, w * .82, h * .13], fill=hexc('#f1e6cf'))
    d.polygon([(0, h * .68), (w, h * .62), (w, h), (0, h)], fill=hexc('#b5432a'))
    d.ellipse([w * .12, h * .62, w * .5, h * .8], fill=hexc('#efe2c4'))
    d.ellipse([w * .22, h * .64, w * .34, h * .72], fill=hexc('#e1a03a'))
    d.ellipse([w * .32, h * .66, w * .42, h * .74], fill=hexc('#7a9b3a'))
    d.rectangle([0, 0, w * .16, h * .7], fill=hexc('#c9a24c'))
    return warp(im, 20, 200, s)

def comp_abstrait(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#e9c341')); d = ImageDraw.Draw(im)
    rnd = random.Random(s)
    for i in range(10):
        x = rnd.uniform(-.1, .8) * w; y = rnd.uniform(-.1, .8) * h; bw = rnd.uniform(.2, .45) * w
        d.polygon([(x, y), (x + bw, y + rnd.uniform(-.1, .1) * h), (x + bw * .8, y + bw * .9), (x - bw * .1, y + bw * .7)],
                  fill=hexc(rnd.choice(['#c2331f', '#1f3c6e', '#f2ead8', '#d78a2c', '#2d6b4f', '#16130f'])))
    return warp(im, 50, 200, s)

def comp_pont(w, h, s):
    im = Image.new('RGB', (w, h), hexc('#c7c3b2')); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w, h * .45], fill=hexc('#d8cfb4'))
    d.ellipse([w * .1, h * .05, w * .5, h * .3], fill=hexc('#e9dfc6'))
    d.rectangle([0, h * .55, w, h], fill=hexc('#4f6f7a'))
    d.rectangle([0, h * .42, w, h * .55], fill=hexc('#8a7a5a'))
    for i in range(5):
        x = w * (.05 + i * .2)
        d.ellipse([x, h * .5, x + w * .18, h * .72], fill=hexc('#3a5560'))
    d.rectangle([0, h * .44, w, h * .52], fill=hexc('#a8936a'))
    for i in range(8):
        x = w * (i / 7)
        d.rectangle([x - 15, h * .2, x + 30, h * .44], fill=hexc(['#7c4a3a', '#efe2c4', '#9c6a3c', '#5a5a6a'][i % 4]))
    return warp(im, 30, 200, s)

WORKS = [
    ('village-rouge', comp_village, 1600, 1280, 11),
    ('bouquet-vermillon', comp_bouquet, 1280, 1600, 12),
    ('femme-col-bleu', comp_portrait, 1200, 1600, 13),
    ('nuit-sur-les-toits', comp_nuit, 1280, 1600, 14),
    ('les-platanes', comp_platanes, 1600, 1280, 15),
    ('fenetre-ouverte', comp_fenetre, 1280, 1600, 16),
    ('composition-jaune', comp_abstrait, 1400, 1400, 17),
    ('le-pont', comp_pont, 1600, 1200, 18),
]

if __name__ == '__main__':
    only = sys.argv[2:] or None
    for name, fn, w, h, s in WORKS:
        if only and name not in only: continue
        random.seed(s)
        t = fn(w, h, s)
        p = paint(t, s, curl=1.4 if name in ('village-rouge', 'les-platanes') else 1.0)
        p.save(f'{OUT}/{name}.png')
        print('ok', name)
