from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

W, H = 1200, 630
BG = (10, 13, 20)
CARD = (19, 25, 39)
TEXT = (244, 246, 250)
MUTED = (152, 162, 182)
RED = (255, 59, 48)
ORANGE = (255, 138, 31)
MINT = (46, 230, 182)
BLUE = (59, 158, 255)

KR = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"
KR_BOLD = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.ttf"
if not os.path.exists(KR_BOLD):
    KR_BOLD = KR

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img, "RGBA")

# soft ambient glows
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse((720, -260, 1400, 320), fill=(255, 106, 61, 60))
gd.ellipse((-260, 380, 380, 900), fill=(46, 230, 182, 28))
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.alpha_composite(img.convert("RGBA"), glow)
d = ImageDraw.Draw(img, "RGBA")

# top accent bar
for x in range(W):
    t = x / (W - 1)
    if t < 0.55:
        k = t / 0.55
        c = tuple(int(RED[i] * (1 - k) + ORANGE[i] * k) for i in range(3))
    else:
        k = (t - 0.55) / 0.45
        c = tuple(int(ORANGE[i] * (1 - k) + MINT[i] * k) for i in range(3))
    d.line([(x, 0), (x, 8)], fill=c + (255,))

# card
card = (70, 70, 1060, 560)
d.rounded_rectangle(card, radius=44, fill=CARD + (255,), outline=(255, 255, 255, 26), width=2)

# avatar
cx, cy, r = 190, 205, 68
d.ellipse((cx - r - 5, cy - r - 5, cx + r + 5, cy + r + 5), fill=ORANGE)
d.ellipse((cx - r - 5, cy - r - 5, cx + r + 5, cy + r + 5), outline=RED, width=6)
d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(20, 27, 44))
f_p0 = ImageFont.truetype(KR_BOLD, 58)
tw = d.textlength("P0", font=f_p0)
d.text((cx - tw / 2, cy - 42), "P0", font=f_p0, fill=TEXT)

f_handle = ImageFont.truetype(KR_BOLD, 44)
f_name = ImageFont.truetype(KR_BOLD, 86)
f_sub = ImageFont.truetype(KR_BOLD, 36)
f_tag = ImageFont.truetype(KR, 26)
f_stat = ImageFont.truetype(KR_BOLD, 40)
f_lbl = ImageFont.truetype(KR, 22)

hx = 290
d.text((hx, 128), "@team.player0", font=f_handle, fill=TEXT)
hw = d.textlength("@team.player0", font=f_handle)
# verified badge
bx = hx + hw + 22
by = 152
d.ellipse((bx - 18, by - 18, bx + 18, by + 18), fill=BLUE)
d.line([(bx - 8, by + 1), (bx - 2, by + 8), (bx + 9, by - 6)], fill=(255, 255, 255), width=5, joint="curve")

d.text((hx, 190), "박광순", font=f_name, fill=TEXT)
d.text((hx, 300), "Korean Food Creator", font=f_sub, fill=(230, 234, 242))
d.text((hx, 352), "K-Food Mukbang & Game Challenges", font=f_tag, fill=MUTED)

# metrics row
stats = [("34K+", "Followers", MINT), ("44M+", "Reel Views", ORANGE), ("12.18M", "Top Reel", TEXT)]
sx = 96
sy = 435
box_w = 300
for i, (v, l, col) in enumerate(stats):
    x0 = sx + i * (box_w + 18)
    d.rounded_rectangle((x0, sy, x0 + box_w, sy + 92), radius=22, fill=(10, 14, 22, 255), outline=(255, 255, 255, 22), width=2)
    d.text((x0 + 24, sy + 12), v, font=f_stat, fill=col)
    d.text((x0 + 24, sy + 57), l, font=f_lbl, fill=MUTED)

out = os.path.join(os.path.dirname(__file__), "..", "assets", "og.png")
os.makedirs(os.path.dirname(out), exist_ok=True)
img.convert("RGB").save(out, optimize=True)
print("saved", out)
