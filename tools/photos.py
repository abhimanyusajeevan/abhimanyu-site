"""Makes every photo on the site: WebP in several widths, plus tools/images.json for build.mjs.
Run: python3 -I tools/photos.py <folder with the original photos>. Never enlarges a photo."""
import base64, io, json, os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
SRC = sys.argv[1]; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + '/assets/photos/'
WIDTHS = [900, 1200, 1700]
# name: (file, crop as left, top, right, bottom in 0..1, quality)
F = (0, 0, 1, 1)
P = {
  # K1000, December 2026
  'k1000-dust': ('d2266a89-2P9A7809.jpeg', (0, .03, 1, .92), 76), 'k1000-dust-tall': ('d2266a89-2P9A7809.jpeg', (.185, .06, .68, 1), 76),
  'k1000-jump': ('f615d88d-055A9318-2.jpeg', F, 76), 'k1000-bend': ('b17b908d-055A9319.jpeg', F, 76),
  'k1000-night': ('759a10db-2P9A7063.jpeg', F, 76), 'k1000-stage': ('990730ef-51485289-b7de-475e-9c5a-9b1c524488ea.jpeg', (.27, .362, .646, .72), 86),
  'k1000-plate': ('7c44dfc6-PXL_20261220_161508075.MP.jpeg', (.462, .492, .672, .606), 88),
  # Coorg, November 2026
  'coorg-bend': ('000acb2d-2P9A2963.jpeg', F, 76), 'coorg-pan': ('968710bb-_DSC0206.jpeg', F, 76), 'coorg-road': ('08728604-2P9A2411.jpeg', (0, .08, 1, .92), 76),
  'coorg-smile': ('f666b85b-DSC02255.jpeg', (0, 0, .8, 1), 76), 'coorg-crew': ('e8be6e9d-DSC02064.jpeg', (.19, 0, .93, 1), 76), 'coorg-arch': ('ba967125-DSC02069.jpeg', (.13, 0, .9, 1), 76),
  'coorg-carpet': ('f6b003ff-DSC09632.jpeg', (.16, .1, 1, .94), 76), 'coorg-carpet-tall': ('f6b003ff-DSC09632.jpeg', (.17, .22, .79, 1), 76),
  'coorg-notes': ('44cfe8ca-DSC02240.jpeg', (0, 0, .715, 1), 76), 'coorg-four': ('bd7ce598-DSC02249.jpeg', F, 76),
}
# upright crops for phones, half-page pictures and cards
P.update({
  'k1000-jump-tall': (P['k1000-jump'][0], (.234, 0, .826, 1), 76), 'coorg-pan-tall': (P['coorg-pan'][0], (.168, 0, .765, 1), 76), 'indore-tall': ('old/indore-wide.jpg', (.2, 0, .64, 1), 78),
  'coorg-smile': (P['coorg-smile'][0], (.19, 0, .75, 1), 78), 'coorg-notes': (P['coorg-notes'][0], (.07, 0, .655, 1), 76), 'coorg-arch': (P['coorg-arch'][0], (.2, 0, .76, 1), 76),
  'card-k1000-26': (P['k1000-bend'][0], (.295, 0, .795, 1), 76), 'card-coorg-26': (P['coorg-road'][0], (.29, 0, .79, 1), 76), 'card-coimbatore-26': ('old/dusk-tall.jpg', (.24, 0, .9, 1), 78),
  'card-nashik': ('old/chase.jpg', (0, .2, 1, .95), 84), 'card-indore': ('old/indore-wide.jpg', (.08, 0, .45, 1), 78), 'card-k1000-25': ('old/g1.jpg', (0, .12, 1, .87), 84),
  'card-coorg-25': ('old/kfest.jpg', F, 78), 'card-coimbatore-25': ('old/pan2.jpg', (.22, 0, .72, 1), 78), 'reel-onboard': ('onboard.png', F, 88),
})
# photos already prepared for the site
for n, f in {'coorg-slide': 'lead-wide', 'coorg-front': 'coorg-front', 'indore': 'indore-wide', 'workshop': 'workshop', 'dusk': 'dusk-tall', 'pan': 'pan2', 'service': 'service2', 'crew': 'crew2', 'dust': 'dust', 'gravel': 'gravel', 'forest': 'forest', 'roof': 'roof', 'engine': 'engine', 'kfest': 'kfest', 'awards': 'awards', 'tool-door': 'indore-door', 'tool-front': 'robusta-front', 'g1': 'g1', 'chase': 'chase', 'topdown': 'topdown', 'bend': 'bend', 'reel-k1000-2025': 'reel-k1000-2025', 'reel-nashik-super-special': 'reel-nashik-super-special', 'reel-nashik-tarmac': 'reel-nashik-tarmac'}.items():
    P[n] = ('old/' + f + '.jpg', F, 70 if n in ('chase', 'g1', 'topdown', 'bend') or n.startswith('reel') else 78)
os.makedirs(OUT, exist_ok=True)
def make(item):
    n, (f, c, q) = item; im = ImageOps.exif_transpose(Image.open(SRC + '/' + f)).convert('RGB'); w, h = im.size
    im = im.crop((round(c[0] * w), round(c[1] * h), round(c[2] * w), round(c[3] * h))); w, h = im.size
    ws = [x for x in WIDTHS if x < w * .88] + [w]
    if n.startswith('card-'): ws = [720]
    for x in ws: (im if x == w else im.resize((x, round(h * x / w)), Image.LANCZOS)).save(f'{OUT}{n}-{x}.webp', quality=q, method=6)
    b = io.BytesIO(); im.resize((20, max(1, round(20 * h / w))), Image.LANCZOS).save(b, 'WEBP', quality=40, method=6)
    return n, {'w': w, 'h': h, 'ws': ws, 'b': base64.b64encode(b.getvalue()).decode()}
with ThreadPoolExecutor(8) as ex: m = dict(ex.map(make, P.items()))
json.dump(m, open(ROOT + '/tools/images.json', 'w'), separators=(',', ':'), sort_keys=True)
print(len(m), 'photos')
