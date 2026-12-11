"""Cắt tem đồng con giáp tròn đúng tâm từ ảnh vẽ (assets/con-giap/<thư mục>/dong-<con>.png)
ra assets/con-giap/tem/<con>.png (512 px, nền trong suốt).
Dùng: python cat_tem.py <thư mục> <con> [<con> ...]"""
import os, sys
import cv2
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))


def cat(src_png, dst_png):
    im = cv2.imread(src_png)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(float)
    h = im.shape[0]
    c = cv2.HoughCircles(cv2.medianBlur(g.astype(np.uint8), 7), cv2.HOUGH_GRADIENT, 1.2, h, param1=80, param2=40,
                         minRadius=int(h * .3), maxRadius=int(h * .5))
    cx, cy, R = (c[0][0] if c is not None else (h / 2, h / 2, h * .45))
    th = np.linspace(0, 2 * np.pi, 360, endpoint=False)
    bg = np.median(np.concatenate([g[:30].ravel(), g[-30:].ravel(), g[:, :30].ravel(), g[:, -30:].ravel()]))
    r_out = int(R)
    for r in range(int(R), int(h * .5)):  # mở rộng tới mép ngoài thật của tem
        xs = np.clip((cx + r * np.cos(th)).astype(int), 0, h - 1)
        ys = np.clip((cy + r * np.sin(th)).astype(int), 0, h - 1)
        if np.median(g[ys, xs]) > bg + 30:
            r_out = r
    r_out -= 4
    img = Image.open(src_png).convert("RGB").crop((int(cx - r_out), int(cy - r_out), int(cx + r_out), int(cy + r_out)))
    img = img.resize((512, 512), Image.LANCZOS)
    m = Image.new("L", (2048, 2048), 0)
    ImageDraw.Draw(m).ellipse((0, 0, 2047, 2047), fill=255)
    img.putalpha(m.resize((512, 512), Image.LANCZOS))
    img.save(dst_png)


if __name__ == "__main__":
    d = sys.argv[1]
    for k in sys.argv[2:]:
        cat(os.path.join(HERE, "assets", "con-giap", d, f"dong-{k}.png"), os.path.join(HERE, "assets", "con-giap", "tem", f"{k}.png"))
        print("Đã cắt", k)
