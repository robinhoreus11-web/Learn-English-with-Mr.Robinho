"""Story covers for the reading library: 600x800 webp, one per text.
usage: python3 covers.py <out_dir> [id ...]"""
import io, math, os, random, sys
import cairocffi as cairo, cairosvg
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 600, 800
EMO = '/home/claude/fe/x/package/icons/modern/'
FONTS = os.path.expanduser('~/.robinho/fonts/')
def font(n, s, w=None):
    f = ImageFont.truetype(FONTS + n, s)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f

# ---------------- palettes ----------------
P = {  # sky top, sky bottom, far silhouette, near silhouette, glow
    'day':      ((96, 176, 240), (196, 232, 255), (120, 190, 120), (70, 150, 90), (255, 240, 170)),
    'meadow':   ((120, 200, 240), (220, 244, 220), (150, 205, 110), (95, 165, 80), (255, 236, 150)),
    'dusk':     ((70, 50, 140), (250, 150, 110), (150, 80, 120), (80, 40, 90), (255, 190, 120)),
    'desert':   ((240, 140, 90), (255, 214, 150), (220, 150, 90), (180, 110, 70), (255, 230, 160)),
    'night':    ((14, 20, 60), (50, 60, 130), (34, 40, 90), (20, 24, 60), (190, 210, 255)),
    'arabian':  ((30, 24, 80), (150, 70, 120), (70, 40, 100), (40, 22, 70), (255, 210, 140)),
    'storm':    ((20, 30, 40), (70, 90, 90), (40, 55, 55), (22, 32, 34), (200, 255, 220)),
    'blood':    ((40, 8, 16), (120, 30, 40), (70, 16, 26), (36, 8, 14), (255, 170, 120)),
    'snow':     ((90, 120, 170), (210, 225, 245), (235, 242, 252), (200, 214, 236), (255, 255, 255)),
    'sea':      ((70, 150, 220), (170, 220, 250), (40, 120, 190), (20, 90, 160), (255, 245, 190)),
    'seanight': ((10, 24, 60), (30, 70, 120), (16, 50, 100), (8, 30, 70), (200, 220, 255)),
    'fog':      ((60, 66, 80), (150, 150, 150), (80, 84, 96), (46, 48, 58), (255, 220, 150)),
    'rose':     ((30, 16, 50), (110, 50, 110), (60, 30, 80), (34, 16, 50), (255, 200, 220)),
    'gold':     ((60, 40, 20), (200, 140, 60), (110, 70, 30), (60, 36, 16), (255, 220, 140)),
    'stadium':  ((10, 20, 50), (40, 70, 110), (40, 120, 60), (30, 100, 50), (255, 255, 220)),
    'warm':     ((90, 50, 40), (220, 150, 100), (120, 70, 50), (80, 44, 32), (255, 220, 160)),
    'office':   ((40, 60, 90), (140, 170, 200), (60, 80, 110), (34, 48, 70), (220, 240, 255)),
    'paper':    ((24, 110, 106), (120, 196, 186), (20, 90, 86), (12, 66, 64), (255, 250, 220)),
    'theatre':  ((60, 6, 20), (170, 30, 50), (90, 10, 30), (50, 4, 16), (255, 210, 140)),
    'autumn':   ((120, 70, 40), (240, 180, 110), (170, 100, 50), (120, 64, 32), (255, 220, 150)),
    'spring':   ((150, 200, 230), (250, 220, 230), (150, 200, 150), (110, 170, 120), (255, 250, 220)),
}

# ---------------- scene drawing (cairo) ----------------
def rgb(c, a=1): return (c[0] / 255, c[1] / 255, c[2] / 255, a)
def grad(cr, top, bot):
    g = cairo.LinearGradient(0, 0, 0, H); g.add_color_stop_rgb(0, *rgb(top)[:3]); g.add_color_stop_rgb(1, *rgb(bot)[:3])
    cr.set_source(g); cr.paint()
def glowdisc(cr, x, y, r, c, a=0.9):
    g = cairo.RadialGradient(x, y, 0, x, y, r * 3)
    g.add_color_stop_rgba(0, *rgb(c, a * 0.55)[:3], a * 0.55); g.add_color_stop_rgba(1, *rgb(c)[:3], 0)
    cr.set_source(g); cr.arc(x, y, r * 3, 0, 2 * math.pi); cr.fill()
    cr.set_source_rgba(*rgb(c, a)); cr.arc(x, y, r, 0, 2 * math.pi); cr.fill()
def stars(cr, rnd, n=70, ymax=420):
    for _ in range(n):
        x, y, r = rnd.uniform(0, W), rnd.uniform(0, ymax), rnd.uniform(0.6, 2.0)
        cr.set_source_rgba(1, 1, 1, rnd.uniform(0.4, 0.95)); cr.arc(x, y, r, 0, 2 * math.pi); cr.fill()
def hills(cr, c, base, amp, freq, ph):
    cr.move_to(0, H)
    for x in range(0, W + 11, 10): cr.line_to(x, base - amp * (0.6 * math.sin(x * freq + ph) + 0.4 * math.sin(x * freq * 2.3 + ph * 1.7)))
    cr.line_to(W, H); cr.close_path(); cr.set_source_rgba(*rgb(c)); cr.fill()
def waves(cr, c, base, amp, ph, a=1):
    cr.move_to(0, H)
    for x in range(0, W + 6, 5): cr.line_to(x, base + amp * math.sin(x / 34 + ph))
    cr.line_to(W, H); cr.close_path(); cr.set_source_rgba(*rgb(c, a)); cr.fill()
def city(cr, c, base, rnd, lit=None):
    x = -10
    while x < W:
        w = rnd.uniform(40, 80); h = rnd.uniform(80, 220)
        cr.set_source_rgba(*rgb(c)); cr.rectangle(x, base - h, w, h + 400); cr.fill()
        if lit:
            for wy in range(int(base - h + 14), int(base), 22):
                for wx in range(int(x + 8), int(x + w - 10), 16):
                    if rnd.random() < 0.35: cr.set_source_rgba(*rgb(lit, 0.8)); cr.rectangle(wx, wy, 7, 10); cr.fill()
        x += w + rnd.uniform(2, 10)
def pines(cr, c, base, rnd, n=14, size=(60, 130)):
    for i in range(n):
        x = i * W / (n - 1) + rnd.uniform(-20, 20); h = rnd.uniform(*size); w = h * 0.45
        cr.set_source_rgba(*rgb(c)); cr.move_to(x, base - h); cr.line_to(x + w, base + 4); cr.line_to(x - w, base + 4); cr.close_path(); cr.fill()
    cr.rectangle(0, base, W, H); cr.fill()
def castle(cr, c, base, cx=420):
    cr.set_source_rgba(*rgb(c))
    for (x, w, h) in [(cx - 120, 60, 170), (cx - 60, 120, 120), (cx + 60, 60, 200)]:
        cr.rectangle(x, base - h, w, h + 400); cr.fill()
        for k in range(int(w // 20)):
            cr.rectangle(x + k * 20 + 2, base - h - 14, 12, 16); cr.fill()
    cr.rectangle(0, base, W, H); cr.fill()
def domes(cr, c, base, rnd):
    cr.set_source_rgba(*rgb(c))
    for (x, w, h, mn) in [(40, 120, 90, False), (150, 30, 230, True), (220, 170, 120, False), (400, 30, 200, True), (450, 130, 80, False)]:
        cr.rectangle(x, base - h, w, h + 400); cr.fill()
        if mn:
            cr.move_to(x - 6, base - h); cr.line_to(x + w / 2, base - h - 50); cr.line_to(x + w + 6, base - h); cr.close_path(); cr.fill()
        else:
            cr.arc(x + w / 2, base - h, w / 2, math.pi, 2 * math.pi); cr.fill()
            cr.rectangle(x + w / 2 - 2, base - h - w / 2 - 26, 4, 28); cr.fill()
    cr.rectangle(0, base, W, H); cr.fill()
def dunes(cr, c1, c2):
    hills(cr, c1, 560, 40, 0.008, 1.0); hills(cr, c2, 640, 30, 0.011, 2.4)
def acacia(cr, c, x, base):
    cr.set_source_rgba(*rgb(c)); cr.rectangle(x - 6, base - 150, 12, 150); cr.fill()
    cr.save(); cr.translate(x, base - 160); cr.scale(1, 0.32); cr.arc(0, 0, 110, 0, 2 * math.pi); cr.restore(); cr.fill()
def rain(cr, rnd, n=120, a=0.25):
    cr.set_line_width(1.6)
    for _ in range(n):
        x, y = rnd.uniform(0, W + 80), rnd.uniform(0, H); cr.set_source_rgba(1, 1, 1, a); cr.move_to(x, y); cr.line_to(x - 10, y + 26); cr.stroke()
def snowfall(cr, rnd, n=110):
    for _ in range(n):
        cr.set_source_rgba(1, 1, 1, rnd.uniform(0.5, 0.95)); cr.arc(rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(1.5, 4), 0, 2 * math.pi); cr.fill()
def fogbands(cr, rnd, c=(255, 255, 255)):
    for i in range(5):
        y = 380 + i * 70; g = cairo.LinearGradient(0, y - 40, 0, y + 40)
        g.add_color_stop_rgba(0, *rgb(c)[:3], 0); g.add_color_stop_rgba(0.5, *rgb(c)[:3], 0.16); g.add_color_stop_rgba(1, *rgb(c)[:3], 0)
        cr.set_source(g); cr.rectangle(0, y - 40, W, 80); cr.fill()
def lightning(cr, x, y):
    cr.set_source_rgba(0.85, 1, 0.9, 0.9); cr.set_line_width(4); cr.move_to(x, y)
    for dx, dy in [(-24, 60), (18, 10), (-30, 70), (16, 8), (-26, 74)]: x += dx; y += dy; cr.line_to(x, y)
    cr.stroke()
def interior(cr, c1, c2, glow):
    cr.set_source_rgba(*rgb(c1)); cr.rectangle(0, 560, W, H); cr.fill()
    cr.set_source_rgba(*rgb(c2, 0.6))
    for x in range(0, W, 60): cr.rectangle(x, 560, 2, 240); cr.fill()
    cr.set_source_rgba(*rgb(glow, 0.12)); cr.rectangle(60, 90, 160, 220); cr.fill()
def stadium(cr, pal):
    for i in range(8):
        cr.set_source_rgba(*rgb(pal[2] if i % 2 else pal[3])); cr.rectangle(0, 560 + i * 30, W, 30); cr.fill()
    for x in (70, 530):
        cr.set_source_rgba(0.1, 0.12, 0.2, 1); cr.rectangle(x - 4, 160, 8, 400); cr.fill()
        glowdisc(cr, x, 150, 18, pal[4], 0.9)
def grid_paper(cr):
    cr.set_source_rgba(1, 1, 1, 0.08); cr.set_line_width(1)
    for x in range(0, W, 30): cr.move_to(x, 0); cr.line_to(x, H); cr.stroke()
    for y in range(0, H, 30): cr.move_to(0, y); cr.line_to(W, y); cr.stroke()

def scene(kind, pal, seed):
    rnd = random.Random(seed); sky1, sky2, far, near, glow = P[pal]
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); cr = cairo.Context(surf)
    grad(cr, sky1, sky2)
    dark = pal in ('night', 'arabian', 'storm', 'blood', 'seanight', 'rose', 'stadium', 'theatre', 'fog')
    if dark and pal not in ('fog', 'theatre'): stars(cr, rnd)
    sun = {'day': (470, 150, 46), 'meadow': (120, 140, 44), 'dusk': (300, 430, 70), 'desert': (440, 330, 60), 'sea': (470, 150, 40),
           'night': (480, 120, 34), 'arabian': (110, 130, 32), 'seanight': (470, 130, 30), 'rose': (480, 120, 34), 'autumn': (470, 170, 44),
           'spring': (480, 140, 40), 'gold': (300, 420, 70)}.get(pal)
    if sun: glowdisc(cr, *sun, glow, 0.95)
    if kind == 'hills': hills(cr, far, 540, 40, 0.010, seed); hills(cr, near, 620, 30, 0.014, seed * 2)
    elif kind == 'savanna': hills(cr, far, 580, 14, 0.008, seed); acacia(cr, near, 470, 590); hills(cr, near, 650, 10, 0.01, 1)
    elif kind == 'dunes': dunes(cr, far, near)
    elif kind == 'sea': waves(cr, far, 560, 12, seed); waves(cr, near, 620, 16, seed + 1.3)
    elif kind == 'city': city(cr, far, 590, rnd, glow if dark else None); city(cr, near, 660, rnd, glow if dark else None)
    elif kind == 'forest': pines(cr, far, 580, rnd, 16, (80, 150)); pines(cr, near, 650, rnd, 11, (90, 170))
    elif kind == 'castle': hills(cr, far, 600, 20, 0.01, seed); castle(cr, near, 620)
    elif kind == 'arabian': dunes(cr, far, far); domes(cr, near, 640, rnd)
    elif kind == 'snow': hills(cr, far, 560, 50, 0.012, seed); hills(cr, near, 640, 30, 0.016, seed + 2); snowfall(cr, rnd)
    elif kind == 'room': interior(cr, near, far, glow)
    elif kind == 'stadium': stadium(cr, P[pal])
    elif kind == 'paper': grid_paper(cr); hills(cr, far, 640, 10, 0.01, seed)
    if pal == 'storm': lightning(cr, 140, 40); rain(cr, rnd, 140, 0.18)
    if pal == 'fog': fogbands(cr, rnd)
    if kind == 'rain': rain(cr, rnd, 160, 0.3); hills(cr, far, 640, 6, 0.01, 1)
    buf = io.BytesIO(); surf.write_to_png(buf); buf.seek(0)
    return Image.open(buf).convert('RGBA')

# ---------------- emoji art ----------------
_cache = {}
def emo(name, size):
    k = (name, size)
    if k not in _cache:
        b = cairosvg.svg2png(url=EMO + name + '.svg', output_width=size, output_height=size)
        _cache[k] = Image.open(io.BytesIO(b)).convert('RGBA')
    return _cache[k]
def shadowed(im, blur=14, off=(0, 14), a=110):
    sh = Image.new('RGBA', (im.width + 80, im.height + 80), (0, 0, 0, 0))
    m = im.getchannel('A').point(lambda v: v * a // 255)
    blk = Image.new('RGBA', im.size, (10, 6, 30, 255)); blk.putalpha(m)
    sh.alpha_composite(blk, (40 + off[0], 40 + off[1])); sh = sh.filter(ImageFilter.GaussianBlur(blur))
    sh.alpha_composite(im, (40, 40)); return sh

# ---------------- text ----------------
def wrap(d, text, f, maxw):
    words = text.split(); lines = []; cur = ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def cover(c):
    pal = c['pal']; img = scene(c['scene'], pal, c.get('seed', 3))
    # soft glow behind the hero
    gl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(gl)
    g.ellipse([W / 2 - 190, 150, W / 2 + 190, 530], fill=P[pal][4] + (90,)); gl = gl.filter(ImageFilter.GaussianBlur(60)); img.alpha_composite(gl)
    # props behind, hero, props in front
    props = c.get('props', [])
    spots = [(70, 380, 150), (410, 120, 130), (420, 400, 140), (60, 150, 120)]
    for i, p in enumerate(props):
        x, y, s = spots[i]; im = shadowed(emo(p, s), 10, (0, 10), 90); img.alpha_composite(im, (x - 40, y - 40))
    hs = c.get('hs', 300); hy = c.get('hy', 190)
    hero = shadowed(emo(c['hero'], hs), 18, (0, 18), 120); img.alpha_composite(hero, ((W - hs) // 2 - 40, hy - 40))
    # title band
    band = Image.new('RGBA', (W, 330), (0, 0, 0, 0)); bd = ImageDraw.Draw(band)
    for y in range(330): bd.line([(0, y), (W, y)], fill=(12, 8, 28, int(235 * min(1, (y / 150) ** 1.3))))
    img.alpha_composite(band, (0, H - 330))
    d = ImageDraw.Draw(img)
    title = c['title']; kicker = c.get('kicker')
    if ':' in title and not kicker: kicker, title = [s.strip() for s in title.split(':', 1)]
    for size in (64, 58, 52, 48, 46, 44):
        f = font('Playfair.ttf', size, 800); lines = wrap(d, title, f, W - 90)
        if len(lines) <= 2 or (size <= 48 and len(lines) <= 3) or size == 44: break
    lh = int(size * 1.12); y = H - 60 - lh * len(lines)
    if kicker:
        fk = font('Poppins-SemiBold.ttf', 22); kt = kicker.upper()
        sp = ' '.join(kt) if len(kt) < 14 else kt
        tw = d.textlength(sp, font=fk); d.text(((W - tw) / 2, y - 44), sp, font=fk, fill=(255, 205, 110))
    for l in lines:
        tw = d.textlength(l, font=f); d.text(((W - tw) / 2 + 2, y + 3), l, font=f, fill=(0, 0, 0, 160)); d.text(((W - tw) / 2, y), l, font=f, fill=(255, 255, 255)); y += lh
    # series label at top
    fl = font('Poppins-SemiBold.ttf', 18); lab = 'MR. ROBINHO  READERS'
    tw = d.textlength(lab, font=fl); lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
    ld.rounded_rectangle([(W - tw) / 2 - 16, 22, (W + tw) / 2 + 16, 56], 17, fill=(10, 6, 30, 110)); img.alpha_composite(lay)
    d = ImageDraw.Draw(img); d.text(((W - tw) / 2, 28), lab, font=fl, fill=(255, 255, 255))
    # book spine
    sp = Image.new('RGBA', (26, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sp)
    for x in range(26): sd.line([(x, 0), (x, H)], fill=(0, 0, 0, int(90 * (1 - x / 26))))
    sd.line([(14, 0), (14, H)], fill=(255, 255, 255, 40), width=2); img.alpha_composite(sp)
    return img.convert('RGB')

C = {
 's-suitcase':        dict(scene='city', pal='dusk', hero='luggage', props=['airplane', 'old-key']),
 's-room404':         dict(scene='room', pal='night', hero='door', props=['old-key', 'bellhop-bell']),
 's-penalty':         dict(scene='stadium', pal='stadium', hero='soccer-ball', props=['goal-net']),
 's-letter':          dict(scene='room', pal='warm', hero='love-letter', props=['books', 'closed-book']),
 's-ten':             dict(scene='city', pal='office', hero='elevator', props=['stopwatch', 'briefcase']),
 's-voice':           dict(scene='city', pal='spring', hero='mobile-phone', props=['studio-microphone', 'sparkles']),
 'c-macbeth-1':       dict(scene='hills', pal='storm', hero='crystal-ball', props=['crown', 'woman-mage-default']),
 'c-macbeth-2':       dict(scene='castle', pal='blood', hero='dagger', props=['crescent-moon', 'candle']),
 'c-macbeth-3':       dict(scene='castle', pal='blood', hero='crown', props=['crossed-swords', 'skull']),
 'c-frank-1':         dict(scene='castle', pal='storm', hero='alembic', props=['high-voltage', 'man-scientist-default']),
 'c-frank-2':         dict(scene='forest', pal='night', hero='ogre', props=['broken-heart']),
 'c-frank-3':         dict(scene='snow', pal='snow', hero='sled', props=['snow-capped-mountain']),
 'c-hamlet-1':        dict(scene='castle', pal='night', hero='ghost', props=['crown', 'skull']),
 'c-hamlet-2':        dict(scene='room', pal='theatre', hero='performing-arts', props=['crown', 'candle']),
 'c-magi':            dict(scene='snow', pal='night', hero='wrapped-gift', props=['watch', 'sparkles']),
 'c-leaf':            dict(scene='rain', pal='fog', hero='maple-leaf', props=['artist-palette', 'window']),
 'c-necklace':        dict(scene='room', pal='rose', hero='gem-stone', props=['ballet-shoes', 'sparkles']),
 'i-bees':            dict(scene='city', pal='paper', hero='honeybee', props=['honey-pot', 'cityscape']),
 'i-sleep':           dict(scene='paper', pal='paper', hero='alarm-clock', props=['sleeping-face', 'bed']),
 'i-desert':          dict(scene='dunes', pal='desert', hero='seedling', props=['cactus', 'potable-water']),
 'i-forget':          dict(scene='paper', pal='paper', hero='brain', props=['thought-balloon', 'magnifying-glass-tilted-left']),
 'o-lion-mouse':      dict(scene='savanna', pal='dusk', hero='lion', props=['mouse']),
 'o-tortoise-hare':   dict(scene='hills', pal='meadow', hero='turtle', props=['rabbit', 'stopwatch']),
 'o-fox-grapes':      dict(scene='hills', pal='autumn', hero='fox', props=['grapes']),
 'o-crow-pitcher':    dict(scene='dunes', pal='desert', hero='amphora', props=['bird', 'potable-water']),
 'o-ant-grasshopper': dict(scene='snow', pal='snow', hero='ant', props=['cricket', 'fallen-leaf']),
 'o-boy-wolf':        dict(scene='hills', pal='day', hero='wolf', props=['boy-default', 'ewe']),
 'o-wind-sun':        dict(scene='hills', pal='day', hero='sun', props=['wind-face', 'cloud']),
 'o-dog-reflection':  dict(scene='sea', pal='sea', hero='dog', props=['bone']),
 'o-town-mouse':      dict(scene='city', pal='dusk', hero='mouse', props=['house-with-garden', 'cityscape']),
 'o-golden-eggs':     dict(scene='hills', pal='gold', hero='goose', props=['egg', 'coin']),
 'o-milkmaid':        dict(scene='hills', pal='meadow', hero='bucket', props=['glass-of-milk', 'chicken']),
 'o-goha-donkey':     dict(scene='arabian', pal='desert', hero='donkey', props=['old-man-default', 'boy-default']),
 'o-fisherman-genie': dict(scene='sea', pal='seanight', hero='person-genie', props=['fishing-pole', 'amphora']),
 'o-ali-baba-1':      dict(scene='arabian', pal='arabian', hero='money-bag', props=['gem-stone', 'locked-with-key']),
 'o-ali-baba-2':      dict(scene='arabian', pal='arabian', hero='coin', props=['money-bag', 'man-wearing-turban-default']),
 'o-goha-pot':        dict(scene='arabian', pal='dusk', hero='pot-of-food', props=['old-man-default', 'shallow-pan-of-food']),
 'o-ali-baba-3':      dict(scene='arabian', pal='arabian', hero='amphora', props=['woman-dancing-default', 'oil-drum']),
 'o-sindbad-1':       dict(scene='sea', pal='sea', hero='whale', props=['ship', 'desert-island']),
 'o-shoemaker-elves': dict(scene='room', pal='warm', hero='mans-shoe', props=['person-elf-default', 'sewing-needle']),
 'o-after-twenty':    dict(scene='city', pal='fog', hero='watch', props=['man-police-officer-default']),
 'o-red-headed':      dict(scene='city', pal='fog', hero='man-red-hair-default', props=['man-detective-default', 'newspaper']),
 'o-elephant-blind':  dict(scene='savanna', pal='desert', hero='elephant', props=['person-with-white-cane-default']),
 'o-story-hour':      dict(scene='hills', pal='spring', hero='window', props=['mantelpiece-clock', 'bird']),
 'o-jumping-frog':    dict(scene='hills', pal='gold', hero='frog', props=['coin', 'cowboy-hat-face']),
 'o-speckled-band':   dict(scene='castle', pal='night', hero='snake', props=['magnifying-glass-tilted-left', 'candle']),
 'o-gift-nightingale':dict(scene='forest', pal='rose', hero='rose', props=['bird', 'full-moon']),
 'o-tell-tale':       dict(scene='room', pal='blood', hero='anatomical-heart', props=['eye', 'candle']),
 'o-open-window':     dict(scene='hills', pal='autumn', hero='window', props=['dog', 'fallen-leaf']),
 'o-gutenberg-pride': dict(scene='hills', pal='spring', hero='top-hat', props=['womans-hat', 'love-letter']),
 'o-gutenberg-jekyll':dict(scene='city', pal='fog', hero='test-tube', props=['top-hat', 'crescent-moon']),
}

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    titles = dict(l.split('\t', 1) for l in open(os.path.join(os.path.dirname(__file__), 'covers_titles.tsv')).read().strip().split('\n'))
    ids = sys.argv[2:] or list(C)
    for i, k in enumerate(ids):
        c = dict(C[k]); c['title'] = titles[k]; c['seed'] = i + 3
        cover(c).save(os.path.join(out, k + '.webp'), 'WEBP', quality=80, method=6)
    print('done', len(ids))
