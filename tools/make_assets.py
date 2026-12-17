#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real page: dark premium board, yellow #ffd23f accent,
line-board rows (badge, punctuality, occupancy meter, headway chip,
status) with an alerts rail. The GIF scans a highlight down the
board while occupancy meters fill and the critical badge pulses.
Deterministic: fixed fictional demo data, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (11, 13, 18)
PANEL = (24, 29, 44)
PANEL2 = (30, 36, 56)
LINE = (42, 48, 73)
YEL = (255, 210, 63)
YEL2 = (245, 166, 35)
TEXT = (244, 241, 228)
MUTED = (154, 163, 184)
AMBER = (255, 176, 32)
ORANGE = (255, 122, 69)
RED = (255, 77, 94)
DARK = (28, 23, 5)

# line, name, mode, punct, occ, headway, target, status
LINES = [
    ("M1", "Central Loop", "Metro", 96, 72, 4, 4, "ok"),
    ("M2", "Harbor Line", "Metro", 76, 108, 7, 4, "critical"),
    ("T3", "Old Town Tram", "Tram", 93, 64, 6, 6, "ok"),
    ("B12", "University Bus", "Bus", 88, 91, 9, 7, "alert"),
    ("B7", "Hillcrest Bus", "Bus", 82, 78, 14, 10, "attention"),
    ("B21", "Airport Bus", "Bus", 64, 96, 18, 8, "critical"),
    ("R1", "North Rail", "Train", 91, 85, 12, 10, "attention"),
    ("F1", "Bay Ferry", "Ferry", 97, 55, 20, 20, "ok"),
]
STATUS_COLOR = {"ok": YEL, "attention": AMBER, "alert": ORANGE, "critical": RED}
STATUS_LABEL = {"ok": "OK", "attention": "Attention", "alert": "Alert", "critical": "Critical"}
ALERTS = [
    ("Critical", "B21 · Delay", RED),
    ("Critical", "M2 · Crowding", RED),
    ("High", "B12 · Crowding", ORANGE),
    ("High", "M2 · Headway", ORANGE),
    ("Medium", "B7 · Headway", AMBER),
    ("Medium", "R1 · Crowding", AMBER),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            continue
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_board(img, highlight=-1, fill=1.0, pulse=0):
    d = ImageDraw.Draw(img, "RGBA")
    W, H = img.size
    # glow
    for i in range(28, 0, -1):
        d.ellipse([W - 420 - i * 9, -260 - i * 7, W + 160 + i * 9, 240 + i * 7],
                  fill=(255, 210, 63, 3))
    # header: yellow sign + title + lang pills
    rounded(d, [44, 36, 116, 108], 18, fill=YEL)
    d.rounded_rectangle([58, 68, 102, 75], radius=3, fill=(21, 19, 16))
    for cx in (64, 80, 96):
        d.ellipse([cx - 7, 65, cx + 7, 79], fill=(21, 19, 16))
        d.ellipse([cx - 3, 68, cx + 3, 75], fill=YEL)
    d.text((136, 40), "ARA 1065", font=font(40, True), fill=YEL)
    d.text((136, 86), "Public Transport Monitor", font=font(24, True), fill=TEXT)
    for i, lang in enumerate(("EN", "PT", "ES")):
        x = W - 252 + i * 72
        rounded(d, [x, 48, x + 60, 88], 20, fill=YEL if lang == "EN" else PANEL,
                outline=LINE)
        d.text((x + 30, 68), lang, font=font(19, True),
               fill=DARK if lang == "EN" else MUTED, anchor="mm")
    # stats strip
    stats = [("85.9%", "Avg punctuality"), ("81.1%", "Avg occupancy"),
             ("3 / 8", "Lines in alert"), ("7", "Open incidents")]
    sw = (W - 88 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 44 + i * (sw + 16)
        rounded(d, [x, 128, x + sw, 208], 18, fill=PANEL, outline=LINE)
        d.text((x + 20, 142), v, font=font(36, True), fill=YEL)
        d.text((x + 20, 186), k, font=font(16), fill=MUTED)
    # board (left) + alerts rail (right)
    board_x2 = int(W * 0.66)
    rounded(d, [44, 228, board_x2, H - 40], 20, fill=PANEL, outline=LINE)
    row_h = (H - 40 - 228 - 16) // len(LINES)
    for i, (code, name, mode, punct, occ, hw, tgt, status) in enumerate(LINES):
        y = 236 + i * row_h
        if i == highlight:
            rounded(d, [56, y + 2, board_x2 - 12, y + row_h - 4], 14,
                    fill=(255, 210, 63, 26), outline=(255, 210, 63, 90))
        col = STATUS_COLOR[status]
        badge = col if not (status == "critical" and pulse) else (255, 120, 130)
        rounded(d, [68, y + 10, 132, y + row_h - 12], 10, fill=badge)
        d.text((100, y + row_h // 2 - 1), code, font=font(19, True),
               fill=(255, 255, 255) if status in ("alert", "critical") else DARK,
               anchor="mm")
        d.text((148, y + 8), name, font=font(19, True), fill=TEXT)
        d.text((148, y + 34), mode, font=font(15), fill=MUTED)
        # punctuality
        px = 372
        d.text((px, y + 4), f"{punct}%", font=font(27, True), fill=TEXT)
        d.text((px, y + 38), "Punctuality", font=font(13), fill=MUTED)
        # occupancy meter
        ox = 500
        d.text((ox, y + 4), f"{occ}%", font=font(27, True), fill=TEXT)
        d.text((ox, y + 38), "Occupancy", font=font(13), fill=MUTED)
        mx2 = board_x2 - 196
        rounded(d, [ox, y + row_h - 13, mx2, y + row_h - 6], 3, fill=(23, 28, 44))
        w = int((mx2 - ox) * min(100, occ) / 100 * fill)
        if w > 4:
            rounded(d, [ox, y + row_h - 13, ox + w, y + row_h - 6], 3,
                    fill=RED if occ >= 100 else ORANGE if occ >= 90 else YEL)
        # headway chip + status
        chip = f"{hw}/{tgt} min"
        cx2 = board_x2 - 24
        d.text((cx2, y + 12), chip, font=font(17, True), fill=TEXT, anchor="ra")
        d.text((cx2, y + 36), STATUS_LABEL[status], font=font(15, True),
               fill=col, anchor="ra")
        if i < len(LINES) - 1:
            d.line([68, y + row_h - 2, board_x2 - 24, y + row_h - 2], fill=LINE)
    # alerts rail
    ax = board_x2 + 20
    d.text((ax, 232), "Alerts", font=font(22, True), fill=TEXT)
    for i, (sev, what, col) in enumerate(ALERTS):
        y = 272 + i * 64
        rounded(d, [ax, y, W - 44, y + 52], 13, fill=PANEL, outline=LINE)
        d.rounded_rectangle([ax, y, ax + 6, y + 52], radius=3, fill=col)
        d.text((ax + 20, y + 8), sev, font=font(16, True), fill=col)
        d.text((ax + 20, y + 29), what, font=font(16), fill=TEXT)
    y = 272 + len(ALERTS) * 64 + 8
    rounded(d, [ax, y, W - 44, H - 40], 16, fill=PANEL2, outline=LINE)
    d.text((ax + 20, y + 14), "Worst line", font=font(15), fill=MUTED)
    d.text((ax + 20, y + 36), "B21 Airport Bus", font=font(20, True), fill=RED)
    d.text((ax + 20, y + 70), "Best line", font=font(15), fill=MUTED)
    d.text((ax + 20, y + 92), "F1 Bay Ferry", font=font(20, True), fill=YEL)


def main():
    ASSETS.mkdir(exist_ok=True)
    img = Image.new("RGB", (1240, 820), BG)
    draw_board(img, highlight=5)
    img.save(ASSETS / "print.png")

    frames = []
    steps = 18
    for f in range(steps):
        fr = Image.new("RGB", (960, 636), BG)
        # scale coordinates by drawing at full size then shrinking
        big = Image.new("RGB", (1240, 820), BG)
        highlight = (f // 3) % len(LINES)
        fill = min(1.0, 0.25 + f / steps)
        draw_board(big, highlight=highlight, fill=fill, pulse=f % 2)
        fr = big.resize((880, 582), Image.LANCZOS).quantize(colors=128, method=Image.MEDIANCUT)
        frames.append(fr)
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=130, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
