import colorsys, os, random, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageEnhance

# Usage: python3 scripts/strata.py <minecraft assets/minecraft/textures dir> [out dir]
ROOT = Path(__file__).resolve().parent.parent
T = Path(sys.argv[1]) / "block"
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "public/images/strata"
STRIP = ROOT / "public/images/mc/transition-top.webp"
ASEPRITE = Path.home() / ".local/share/Steam/steamapps/common/Aseprite/aseprite"
B = 16


def save_sprite(im, path):
    im.save(path)
    with tempfile.TemporaryDirectory() as cfg:
        subprocess.run([ASEPRITE, "-b", path, "--save-as", path], check=True, env={**os.environ, "ASEPRITE_USER_FOLDER": cfg})
    if b"sRGB" not in Path(path).read_bytes():
        raise RuntimeError(f"Aseprite did not re-save {path}")


_cache = {}
def tex(name):
    if name not in _cache:
        _cache[name] = Image.open(T / f"{name}.png").convert("RGBA").crop((0, 0, B, B))
    return _cache[name]


def dark(name, f):
    return ImageEnhance.Brightness(tex(name)).enhance(f)


class Grid:
    def __init__(self, w, h, fill):
        self.w, self.h = w, h
        self.c = [[fill] * w for _ in range(h)]

    def set(self, x, y, v, wrap_y=True):
        if not wrap_y and not 0 <= y < self.h:
            return
        self.c[y % self.h][x % self.w] = v

    def get(self, x, y):
        return self.c[y % self.h][x % self.w]

    def blob(self, r, cx, cy, size, v, only=None, wrap_y=True):
        cells = [(cx, cy)]
        for _ in range(size - 1):
            x, y = r.choice(cells)
            dx, dy = r.choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
            cells.append((x + dx, y + dy))
        for x, y in cells:
            if not wrap_y and not 0 <= y < self.h:
                continue
            v0 = self.get(x, y)
            if only is None or (isinstance(v0, str) and v0 in only):
                self.set(x, y, v)

    def render(self, transparent=None):
        im = Image.new("RGBA", (self.w * B, self.h * B), (0, 0, 0, 0))
        for y, row in enumerate(self.c):
            for x, v in enumerate(row):
                if v is None or v == transparent:
                    continue
                im.alpha_composite(v if isinstance(v, Image.Image) else tex(v), (x * B, y * B))
        return im


def ores(g, r, table, base, wrap_y=True, y0=0, y1=None):
    y1 = g.h if y1 is None else y1
    for name, count, size in table:
        for _ in range(count):
            g.blob(r, r.randrange(g.w), r.randrange(y0, y1), r.randint(*size), name, only=base, wrap_y=wrap_y)


STONE_ORES = [("coal_ore", 4, (3, 6)), ("iron_ore", 3, (2, 4)), ("copper_ore", 2, (2, 5)), ("gold_ore", 1, (2, 3)), ("redstone_ore", 1, (2, 4)), ("lapis_ore", 1, (2, 3))]
DEEP_ORES = [("deepslate_iron_ore", 2, (2, 4)), ("deepslate_redstone_ore", 2, (2, 5)), ("deepslate_gold_ore", 1, (2, 3)), ("deepslate_lapis_ore", 1, (2, 3)), ("deepslate_diamond_ore", 1, (1, 3)), ("deepslate_copper_ore", 1, (2, 3)), ("deepslate_emerald_ore", 1, (1, 1))]


def stone_layer(r, w=24, h=12):
    g = Grid(w, h, "stone")
    for name in ["andesite", "andesite", "diorite", "granite", "gravel"]:
        g.blob(r, r.randrange(w), r.randrange(h), r.randint(6, 12), name)
    ores(g, r, STONE_ORES, {"stone"})
    return g


def deepslate_layer(r, w=24, h=12, sculk=False):
    g = Grid(w, h, "deepslate")
    for _ in range(3):
        g.blob(r, r.randrange(w), r.randrange(h), r.randint(5, 10), "tuff")
    if sculk:
        for _ in range(9):
            g.blob(r, r.randrange(w), r.randrange(h), r.randint(2, 5), "sculk", only={"deepslate", "tuff"})
        for _ in range(2):
            x, y = r.randrange(w), r.randrange(h)
            if g.get(x, y) == "sculk":
                g.set(x, y, "sculk_catalyst_side")
    ores(g, r, DEEP_ORES[:5] if sculk else DEEP_ORES, {"deepslate"})
    return g


def edge(r, w, lo, hi):
    y, out = r.randint(lo, hi), []
    for _ in range(w):
        y = max(lo, min(hi, y + r.choice([-1, 0, 0, 1])))
        out.append(y)
    out[-1] = out[0] if abs(out[-2] - out[0]) <= 1 else out[-1]
    return out


def cut_stone_deepslate(r, w=24, h=6):
    g = Grid(w, h, "stone")
    e = edge(r, w, 1, h - 2)
    for x in range(w):
        for y in range(e[x], h):
            g.set(x, y, "deepslate")
        if r.random() < 0.25:
            g.set(x, e[x] - 1, "deepslate")
    for _ in range(3):
        x = r.randrange(w)
        g.blob(r, x, e[x], r.randint(3, 6), "tuff", wrap_y=False)
    ores(g, r, STONE_ORES[:3], {"stone"}, wrap_y=False)
    ores(g, r, DEEP_ORES[:3], {"deepslate"}, wrap_y=False)
    return g


def cut_deepslate_bedrock(r, w=24, h=5):
    g = Grid(w, h, "deepslate")
    for y in range(h):
        p = [0.0, 0.1, 0.35, 0.7, 1.0][y]
        for x in range(w):
            if r.random() < p:
                g.set(x, y, "bedrock")
    ores(g, r, DEEP_ORES[:2], {"deepslate"}, wrap_y=False, y1=3)
    return g


def mineshaft(r, w=32, h=7, wall="stone"):
    g = Grid(w, h, wall)
    back = dark("cobblestone" if wall == "stone" else "cobbled_deepslate", 0.55)
    for x in range(w):
        for y in range(1, h - 1):
            g.set(x, y, back)
        if r.random() < 0.3:
            g.set(x, 1, wall)
    ores(g, r, STONE_ORES[:3] if wall == "stone" else DEEP_ORES[:3], {wall}, wrap_y=False)
    im = g.render()
    planks = tex("oak_planks")
    for k in range(4, w, 8):
        im.alpha_composite(planks, (k * B, 1 * B))
        im.alpha_composite(planks, ((k - 1) * B, 1 * B))
        im.alpha_composite(planks, ((k + 1) * B, 1 * B))
        post = planks.crop((6, 0, 10, B))
        for y in range(2, h - 1):
            im.alpha_composite(post, (k * B + 6, y * B))
        if r.random() < 0.6:
            im.alpha_composite(tex("torch"), ((k + 1) * B - 3, 3 * B))
    floor_y = (h - 1) * B
    for x in range(0, w * B, 8):
        im.paste((92, 66, 38, 255), (x + 1, floor_y - 3, x + 6, floor_y))
    im.paste((150, 150, 158, 255), (0, floor_y - 5, w * B, floor_y - 3))
    im.paste((96, 96, 104, 255), (0, floor_y - 3, w * B, floor_y - 2))
    web = tex("cobweb")
    for _ in range(5):
        x = r.randrange(w)
        if x % 8 not in (3, 4, 5):
            im.alpha_composite(web, (x * B, r.choice([2, 2, h - 2]) * B))
    return im


def geode(r, w=13, h=11):
    g = Grid(w, h, None)
    cx, cy = (w - 1) / 2, (h - 1) / 2
    inner = []
    for y in range(h):
        for x in range(w):
            d = ((x - cx) / (w / 2)) ** 2 + ((y - cy) / (h / 2)) ** 2
            d += r.uniform(-0.03, 0.03)
            if d > 1.0:
                continue
            if d > 0.80:
                g.set(x, y, "smooth_basalt")
            elif d > 0.60:
                g.set(x, y, "calcite")
            elif d > 0.36:
                g.set(x, y, "budding_amethyst" if r.random() < 0.3 else "amethyst_block")
            else:
                g.set(x, y, dark("amethyst_block", 0.18))
                inner.append((x, y))
    im = g.render()
    buds = ["amethyst_cluster", "large_amethyst_bud", "medium_amethyst_bud", "small_amethyst_bud"]
    for x, y in inner:
        for dx, dy, rot in [(0, 1, 0), (0, -1, 180), (-1, 0, 270), (1, 0, 90)]:
            n = g.get(x + dx, y + dy) if 0 <= x + dx < w and 0 <= y + dy < h else None
            if isinstance(n, str) and "amethyst" in n and r.random() < 0.7:
                im.alpha_composite(tex(r.choice(buds)).rotate(rot), (x * B, y * B))
                break
    return im


def deep_dark(r, w=32, h=8):
    g = Grid(w, h, "deepslate")
    air = dark("deepslate", 0.24)
    e_top, e_bot = edge(r, w, 1, 2), edge(r, w, 5, 6)
    for x in range(w):
        for y in range(e_top[x] + 1, e_bot[x]):
            g.set(x, y, air)
        if r.random() < 0.88:
            g.set(x, e_bot[x], "sculk")
        if r.random() < 0.35:
            g.set(x, e_bot[x] + 1, "sculk")
        if r.random() < 0.55:
            g.set(x, e_top[x], "sculk")
    ores(g, r, DEEP_ORES[:2], {"deepslate"}, wrap_y=False)
    for _ in range(3):
        x = r.randrange(w)
        g.set(x, e_bot[x], "sculk_catalyst_side")
    im = g.render()
    vein = tex("sculk_vein")
    for x in range(w):
        if r.random() < 0.4:
            im.alpha_composite(vein, (x * B, (e_top[x] + 1) * B))
    tendril = Image.open(T / "sculk_sensor_tendril_inactive.png").convert("RGBA").crop((0, 0, B, B))
    for x in r.sample(range(w), 7):
        y = (e_bot[x] - 1) * B
        if r.random() < 0.5:
            im.alpha_composite(tex("sculk_sensor_side").crop((0, 8, B, B)), (x * B, y + 8))
            im.alpha_composite(tendril.crop((0, 8, B, B)), (x * B, y))
        else:
            im.alpha_composite(tex("sculk_shrieker_side").crop((0, 8, B, B)), (x * B, y + 8))
    return im


def surface(r):
    im = Image.open(STRIP).convert("RGBA").resize((320, 112), Image.NEAREST)
    for cy in range(im.height // B):
        for cx in range(im.width // B):
            box = (cx * B, cy * B, cx * B + B, cy * B + B)
            px = [p for p in im.crop(box).getdata() if p[3] > 200]
            if len(px) < 200:
                continue
            avg = [sum(p[i] for p in px) / len(px) / 255 for i in range(3)]
            h, l, sat = colorsys.rgb_to_hls(*avg)
            if sat < 0.12:
                name = r.choices(["stone", "coal_ore", "iron_ore", "andesite"], [14, 2, 1, 2])[0]
                im.paste(tex(name), box)
    return im


OUT.mkdir(parents=True, exist_ok=True)
jobs = {
    "surface": surface,
    "stone-layer": lambda r: stone_layer(r).render(),
    "deepslate-layer": lambda r: deepslate_layer(r).render(),
    "cut-stone-deepslate": lambda r: cut_stone_deepslate(r).render(),
    "cut-deepslate-bedrock": lambda r: cut_deepslate_bedrock(r).render(),
    "mineshaft": lambda r: mineshaft(r, wall="deepslate"),
    "geode": lambda r: geode(r),
    "deep-dark": lambda r: deep_dark(r),
}
for i, (name, fn) in enumerate(jobs.items()):
    im = fn(random.Random(1000 + i))
    save_sprite(im, str(OUT / f"{name}.png"))
    print(name, im.size)
