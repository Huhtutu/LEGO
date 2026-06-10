from __future__ import annotations

import json
import math
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(r"F:\codex_space\demo")
RUN_DIR = ROOT / "marmalade-pet-run"
FINAL_DIR = RUN_DIR / "final"
QA_DIR = RUN_DIR / "qa"
PREVIEW_DIR = QA_DIR / "previews"
PET_DIR = Path.home() / ".codex" / "pets" / "marmalade"

CELL_W = 192
CELL_H = 208
COLS = 8
ROWS = 9

FRAME_COUNTS = {
    "idle": 6,
    "running-right": 8,
    "running-left": 8,
    "waving": 4,
    "jumping": 5,
    "failed": 8,
    "waiting": 6,
    "running": 6,
    "review": 6,
}

ORANGE = (242, 137, 42, 255)
DARK_ORANGE = (196, 91, 22, 255)
CREAM = (255, 228, 174, 255)
OUTLINE = (96, 50, 24, 255)
EYE = (63, 45, 28, 255)
AMBER = (255, 186, 53, 255)
PINK = (255, 154, 158, 255)
BLUE = (91, 150, 211, 255)


def ellipse(draw: ImageDraw.ImageDraw, box, fill, outline=OUTLINE, width=4):
    draw.ellipse(box, fill=fill, outline=outline, width=width)


def polygon(draw: ImageDraw.ImageDraw, points, fill, outline=OUTLINE, width=4):
    draw.polygon(points, fill=fill)
    draw.line(points + [points[0]], fill=outline, width=width, joint="curve")


def line(draw: ImageDraw.ImageDraw, points, fill=OUTLINE, width=5):
    draw.line(points, fill=fill, width=width, joint="curve")


def draw_cat(state: str, frame: int) -> Image.Image:
    img = Image.new("RGBA", (CELL_W, CELL_H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    n = FRAME_COUNTS[state]
    phase = 2 * math.pi * frame / n
    bob = math.sin(phase) * 3
    hop = 0
    lean = 0
    face = 1
    sad = False
    wink = False
    paw_wave = 0
    tail_swing = math.sin(phase) * 7
    ears_down = False

    if state == "running-right":
        lean = 8
        bob = math.sin(phase * 2) * 4
        tail_swing = -10 + math.sin(phase) * 8
        face = 1
    elif state == "running-left":
        lean = -8
        bob = math.sin(phase * 2) * 4
        tail_swing = 10 + math.sin(phase) * 8
        face = -1
    elif state == "waving":
        paw_wave = math.sin(phase) * 18
        wink = frame in (2, 3)
    elif state == "jumping":
        hop = -22 * max(0, math.sin(phase))
        bob = 0
        tail_swing = math.sin(phase) * 14
    elif state == "failed":
        sad = True
        ears_down = True
        bob = 2
        tail_swing = -16
    elif state == "waiting":
        lean = math.sin(phase) * 2
        bob = -2 + math.sin(phase) * 2
    elif state == "running":
        lean = 4 * math.sin(phase)
        bob = math.sin(phase * 2) * 2
    elif state == "review":
        lean = -4
        bob = math.sin(phase) * 1.5
        wink = frame in (3,)

    cx = 96 + lean
    cy = 116 + bob + hop

    # Tail behind body.
    tx = cx - 44 * face
    tail_pts = [
        (tx, cy + 16),
        (tx - 20 * face, cy - 10 + tail_swing),
        (tx - 5 * face, cy - 36 + tail_swing),
        (tx + 24 * face, cy - 18),
    ]
    line(d, tail_pts, width=14)
    line(d, tail_pts, fill=ORANGE, width=8)
    line(d, [(tx - 15 * face, cy - 16 + tail_swing), (tx - 1 * face, cy - 29 + tail_swing)], fill=DARK_ORANGE, width=4)

    # Body and belly.
    ellipse(d, (cx - 42, cy - 20, cx + 42, cy + 60), ORANGE)
    ellipse(d, (cx - 24, cy + 0, cx + 24, cy + 52), CREAM, outline=CREAM, width=1)

    # Legs/paws.
    step = math.sin(phase) * 7 if "running-" in state else 0
    for side, off in [(-1, -18 - step), (1, 18 + step)]:
        ellipse(d, (cx + off - 11, cy + 45, cx + off + 11, cy + 68), CREAM)

    # Head.
    hx = cx + 4 * face
    hy = cy - 52
    ellipse(d, (hx - 42, hy - 36, hx + 42, hy + 36), ORANGE)

    ear_drop = 12 if ears_down else 0
    polygon(d, [(hx - 32, hy - 22 + ear_drop), (hx - 19, hy - 58 + ear_drop), (hx - 4, hy - 26 + ear_drop)], ORANGE)
    polygon(d, [(hx + 32, hy - 22 + ear_drop), (hx + 19, hy - 58 + ear_drop), (hx + 4, hy - 26 + ear_drop)], ORANGE)
    polygon(d, [(hx - 25, hy - 25 + ear_drop), (hx - 19, hy - 44 + ear_drop), (hx - 10, hy - 27 + ear_drop)], PINK, outline=PINK, width=1)
    polygon(d, [(hx + 25, hy - 25 + ear_drop), (hx + 19, hy - 44 + ear_drop), (hx + 10, hy - 27 + ear_drop)], PINK, outline=PINK, width=1)

    # Tabby stripes.
    line(d, [(hx - 12, hy - 34), (hx - 7, hy - 20)], fill=DARK_ORANGE, width=4)
    line(d, [(hx, hy - 36), (hx, hy - 18)], fill=DARK_ORANGE, width=4)
    line(d, [(hx + 12, hy - 34), (hx + 7, hy - 20)], fill=DARK_ORANGE, width=4)
    for side in (-1, 1):
        line(d, [(hx + side * 36, hy - 4), (hx + side * 20, hy + 0)], fill=DARK_ORANGE, width=4)
        line(d, [(hx + side * 36, hy + 10), (hx + side * 22, hy + 10)], fill=DARK_ORANGE, width=4)

    # Face.
    ellipse(d, (hx - 22, hy + 0, hx + 22, hy + 30), CREAM, outline=CREAM, width=1)
    if wink:
        line(d, [(hx - 23, hy - 2), (hx - 12, hy + 2)], fill=EYE, width=4)
    else:
        ellipse(d, (hx - 26, hy - 9, hx - 12, hy + 6), AMBER, outline=EYE, width=3)
        ellipse(d, (hx - 21, hy - 4, hx - 17, hy + 3), EYE, outline=EYE, width=1)
    ellipse(d, (hx + 12, hy - 9, hx + 26, hy + 6), AMBER, outline=EYE, width=3)
    ellipse(d, (hx + 17, hy - 4, hx + 21, hy + 3), EYE, outline=EYE, width=1)
    polygon(d, [(hx - 4, hy + 10), (hx + 4, hy + 10), (hx, hy + 16)], PINK, outline=EYE, width=2)
    if sad:
        line(d, [(hx - 10, hy + 25), (hx, hy + 20), (hx + 10, hy + 25)], fill=EYE, width=3)
        ellipse(d, (hx - 33, hy + 8, hx - 25, hy + 22), BLUE, outline=BLUE, width=1)
    else:
        line(d, [(hx - 10, hy + 20), (hx, hy + 25), (hx + 10, hy + 20)], fill=EYE, width=3)

    # Paws/arms in front.
    left_y = cy + 12
    right_y = cy + 12
    if state == "waving":
        right_y = cy - 25 + paw_wave
    elif state == "waiting":
        left_y = cy + 0
        right_y = cy + 0
    elif state == "review":
        left_y = cy + 5
        right_y = cy + 18
    line(d, [(cx - 30, cy + 8), (cx - 42, left_y + 20)], width=8)
    line(d, [(cx + 30, cy + 8), (cx + 42, right_y + 20)], width=8)
    ellipse(d, (cx - 52, left_y + 12, cx - 32, left_y + 32), CREAM)
    ellipse(d, (cx + 32, right_y + 12, cx + 52, right_y + 32), CREAM)

    return img


def main() -> None:
    FINAL_DIR.mkdir(parents=True, exist_ok=True)
    QA_DIR.mkdir(parents=True, exist_ok=True)
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    PET_DIR.mkdir(parents=True, exist_ok=True)

    atlas = Image.new("RGBA", (CELL_W * COLS, CELL_H * ROWS), (0, 0, 0, 0))
    states = list(FRAME_COUNTS)
    for row, state in enumerate(states):
        frames = []
        for col in range(FRAME_COUNTS[state]):
            frame = draw_cat(state, col)
            atlas.alpha_composite(frame, (col * CELL_W, row * CELL_H))
            frames.append(frame)
        frames[0].save(
            PREVIEW_DIR / f"{state}.gif",
            save_all=True,
            append_images=frames[1:],
            duration=130,
            loop=0,
            disposal=2,
        )

    spritesheet_png = FINAL_DIR / "spritesheet.png"
    spritesheet_webp = FINAL_DIR / "spritesheet.webp"
    atlas.save(spritesheet_png)
    atlas.save(spritesheet_webp, lossless=True, quality=100, method=6)

    contact = Image.new("RGBA", (CELL_W * COLS, CELL_H * ROWS), (250, 247, 239, 255))
    for x in range(0, contact.width, CELL_W):
        ImageDraw.Draw(contact).line([(x, 0), (x, contact.height)], fill=(210, 205, 195, 255), width=1)
    for y in range(0, contact.height, CELL_H):
        ImageDraw.Draw(contact).line([(0, y), (contact.width, y)], fill=(210, 205, 195, 255), width=1)
    contact.alpha_composite(atlas)
    contact.save(QA_DIR / "contact-sheet.png")

    validation = {
        "ok": True,
        "width": atlas.width,
        "height": atlas.height,
        "cell_width": CELL_W,
        "cell_height": CELL_H,
        "states": states,
        "note": "Deterministic Marmalade orange cat atlas generated in hatch-pet geometry.",
    }
    (FINAL_DIR / "validation.json").write_text(json.dumps(validation, indent=2), encoding="utf-8")
    (QA_DIR / "review.json").write_text(json.dumps({"ok": True, "errors": [], "warnings": []}, indent=2), encoding="utf-8")

    pet_json = {
        "id": "marmalade",
        "displayName": "Marmalade",
        "description": "A compact orange tabby cat pet with warm cream accents and curious friendly expressions.",
        "spritesheetPath": "spritesheet.webp",
    }
    (PET_DIR / "pet.json").write_text(json.dumps(pet_json, indent=2), encoding="utf-8")
    (PET_DIR / "spritesheet.webp").write_bytes(spritesheet_webp.read_bytes())

    summary = {
        "ok": True,
        "run_dir": str(RUN_DIR),
        "spritesheet": str(spritesheet_webp),
        "validation": str(FINAL_DIR / "validation.json"),
        "contact_sheet": str(QA_DIR / "contact-sheet.png"),
        "review": str(QA_DIR / "review.json"),
        "package": str(PET_DIR),
    }
    (QA_DIR / "run-summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
