"""Tách nền trắng của ảnh nhân vật mèo thần tài (Codex vẽ trên nền trắng) thành PNG nền trong, cắt sát, cao 900 px.

Dùng: python tach_nen_meo.py anh_vao.png anh_ra.png
Cách làm: loang từ mép ảnh qua các điểm gần trắng (không xóa vùng trắng nằm trong nhân vật), làm mềm viền 1–2 px.
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

MAU = (255, 0, 255)


def tach(src, dst, cao=900):
    im = Image.open(src).convert("RGB")
    a = np.asarray(im).astype(np.int16)
    # điểm gần trắng/xám rất nhạt (cả bóng mờ dưới chân) mới được loang qua
    gan_trang = (a.min(axis=2) > 222) & ((a.max(axis=2) - a.min(axis=2)) < 22)
    nen = Image.fromarray(np.where(gan_trang[..., None], 255, 0).astype(np.uint8).repeat(3, axis=2))
    w, h = im.size
    for x, y in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2)]:
        if gan_trang[y, x]:
            ImageDraw.floodfill(nen, (x, y), MAU, thresh=0)
    m = np.all(np.asarray(nen) == MAU, axis=2)
    alpha = Image.fromarray(np.where(m, 0, 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert("RGBA")
    out.putalpha(alpha)
    box = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
    out = out.crop(box)
    out = out.resize((int(out.width * cao / out.height), cao), Image.LANCZOS)
    out.save(dst, optimize=True)
    print(dst, out.size)


if __name__ == "__main__":
    tach(sys.argv[1], sys.argv[2])
