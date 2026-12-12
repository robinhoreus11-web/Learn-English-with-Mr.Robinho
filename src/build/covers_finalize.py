"""Turn an illustration into a finished cover: brand logo on top, title at the bottom, colours taken from the picture.
usage: python3 finalize.py <image> <id> <title> [kicker]  -> out/<id>.webp (600x800, site) and big/<id>.jpg (1200x1600, sharing)"""
import colorsys, io, os, sys
import numpy as np, cairosvg
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

FONTS = os.path.expanduser('~/.robinho/fonts/')
def font(n, s, w=None):
    f = ImageFont.truetype(FONTS + n, s)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f

def palette(im):
    a = np.asarray(im.resize((120, 160))).reshape(-1, 3) / 255.0
    hsv = np.array([colorsys.rgb_to_hsv(*p) for p in a])
    bot = np.asarray(im.resize((120, 160)))[120:].reshape(-1, 3).mean(0)
    h, s, v = colorsys.rgb_to_hsv(*(bot / 255)); dark = tuple(int(c * 255) for c in colorsys.hsv_to_rgb(h, min(1, s * 1.1 + .1), .16))
    m = (hsv[:, 1] > .35) & (hsv[:, 2] > .65)
    hh = np.median(hsv[m, 0]) if m.sum() > 50 else .11
    accent = tuple(int(c * 255) for c in colorsys.hsv_to_rgb(hh, .62, 1.0))
    cream = tuple(int(c * 255) for c in colorsys.hsv_to_rgb(hh, .12, 1.0))
    return dark, accent, cream

def logo_mark(size, bg, fg, wave):
    hx = lambda c: '#%02x%02x%02x' % c[:3]
    svg = f'''<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="28" fill="{hx(bg)}"/>
<path d="M26 98V30h28c14 0 23 8 23 20s-9 20-23 20H26M52 70l24 28" fill="none" stroke="{hx(fg)}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="none" stroke="{hx(wave)}" stroke-width="6" stroke-linecap="round"><path d="M86 38a14 14 0 0 1 0 22"/><path d="M96 28a28 28 0 0 1 0 42"/></g></svg>'''
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode(), output_width=size, output_height=size))).convert('RGBA')

def wrap(d, text, f, maxw):
    words = text.split(); lines = []; cur = ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur]

def finish(src, title, kicker=None, W=1200, H=1600):
    im = ImageOps.fit(Image.open(src).convert('RGB'), (W, H), Image.LANCZOS, centering=(.5, .45))
    dark, accent, cream = palette(im)
    img = im.convert('RGBA'); k = W / 600
    # bottom title band in the picture's own dark tone
    band = Image.new('RGBA', (W, int(H * .42)), (0, 0, 0, 0)); bd = ImageDraw.Draw(band)
    for y in range(band.height): bd.line([(0, y), (W, y)], fill=dark + (int(238 * min(1, (y / (band.height * .55)) ** 1.5)),))
    img.alpha_composite(band, (0, H - band.height))
    # soft top shade so the logo reads on any sky
    top = Image.new('RGBA', (W, int(170 * k)), (0, 0, 0, 0)); td = ImageDraw.Draw(top)
    for y in range(top.height): td.line([(0, y), (W, y)], fill=dark + (int(120 * (1 - y / top.height) ** 1.6),))
    img.alpha_composite(top)
    # logo: mark + name, on a glass pill
    ms = int(54 * k); mark = logo_mark(ms, dark, cream, accent)
    f1 = font('Poppins-SemiBold.ttf', int(12.5 * k)); f2 = font('Poppins-ExtraBold.ttf', int(25 * k))
    tmp = ImageDraw.Draw(img); w1 = tmp.textlength('LEARN ENGLISH WITH', font=f1); w2 = tmp.textlength('Mr. ROBINHO', font=f2)
    pw = int(ms + 14 * k + max(w1, w2) + 34 * k); ph = int(ms + 16 * k); px, py = int(22 * k), int(22 * k)
    glass = img.crop((px, py, px + pw, py + ph)).filter(ImageFilter.GaussianBlur(10 * k))
    pill = Image.new('RGBA', (pw, ph), (0, 0, 0, 0)); m = Image.new('L', (pw, ph), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, pw - 1, ph - 1], ph // 2, fill=255)
    tint = Image.new('RGBA', (pw, ph), dark + (120,)); glass.alpha_composite(tint); pill.paste(glass, (0, 0), m)
    ImageDraw.Draw(pill).rounded_rectangle([0, 0, pw - 1, ph - 1], ph // 2, outline=cream + (90,), width=max(1, int(1.2 * k)))
    img.alpha_composite(pill, (px, py)); img.alpha_composite(mark, (px + int(8 * k), py + int(8 * k)))
    d = ImageDraw.Draw(img); tx = px + int(8 * k) + ms + int(12 * k)
    d.text((tx, py + int(10 * k)), 'LEARN ENGLISH WITH', font=f1, fill=cream)
    d.text((tx, py + int(23 * k)), 'Mr. ', font=f2, fill=cream); d.text((tx + d.textlength('Mr. ', font=f2), py + int(23 * k)), 'ROBINHO', font=f2, fill=accent)
    # title
    if ':' in title and not kicker: kicker, title = [s.strip() for s in title.split(':', 1)]
    for size in (64, 58, 52, 48, 44):
        f = font('Playfair.ttf', int(size * k), 800); lines = wrap(d, title, f, W - 90 * k)
        if len(lines) <= 2 or (size <= 48 and len(lines) <= 3) or size == 44: break
    lh = int(size * k * 1.12); y = H - int(62 * k) - lh * len(lines)
    if kicker:
        fk = font('Poppins-SemiBold.ttf', int(21 * k)); kt = ' '.join(kicker.upper()) if len(kicker) < 14 else kicker.upper()
        tw = d.textlength(kt, font=fk); d.text(((W - tw) / 2, y - 46 * k), kt, font=fk, fill=accent)
    for l in lines:
        tw = d.textlength(l, font=f)
        d.text(((W - tw) / 2 + 2 * k, y + 3 * k), l, font=f, fill=(0, 0, 0, 150)); d.text(((W - tw) / 2, y), l, font=f, fill=cream); y += lh
    # thin accent rule under the title
    d.rounded_rectangle([W / 2 - 34 * k, H - 38 * k, W / 2 + 34 * k, H - 34 * k], 2 * k, fill=accent)
    # book spine
    sp = Image.new('RGBA', (int(26 * k), H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sp)
    for x in range(sp.width): sd.line([(x, 0), (x, H)], fill=(0, 0, 0, int(90 * (1 - x / sp.width))))
    sd.line([(int(14 * k), 0), (int(14 * k), H)], fill=(255, 255, 255, 40), width=2); img.alpha_composite(sp)
    return img.convert('RGB')

if __name__ == '__main__':
    src, cid, title = sys.argv[1:4]; kicker = sys.argv[4] if len(sys.argv) > 4 else None
    here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(here + '/big', exist_ok=True); os.makedirs(here + '/out', exist_ok=True)
    big = finish(src, title, kicker); big.save(f'{here}/big/{cid}.jpg', quality=90)
    big.resize((600, 800), Image.LANCZOS).save(f'{here}/out/{cid}.webp', 'WEBP', quality=84, method=6)
    print('ok', cid)
