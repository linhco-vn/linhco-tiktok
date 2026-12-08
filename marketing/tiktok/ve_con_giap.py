"""Vẽ thử / vẽ bộ 12 con giáp (con giáp Việt: Sửu là trâu, Mão là mèo) bằng Cloudflare Workers AI.
Dùng: python ve_con_giap.py --kieu dongho,dong,mau_nuoc,son_mai --con suu,mao,ngo [--thu-muc thu]
Ảnh vuông 1024 px lưu ở assets/con-giap/<thư mục>/<kiểu>-<con>.png. Ảnh đã có thì bỏ qua."""
import argparse, base64, io, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from ve_anh import call, HetHanMuc, IMG  # dùng chung cách gọi Cloudflare

CON = {
    "ty": "a small field mouse", "suu": "a Vietnamese water buffalo with large curved horns",
    "dan": "a tiger", "mao": "a domestic cat (a cat, not a rabbit)", "thin": "an oriental dragon",
    "ty2": "a snake", "ngo": "a horse", "mui": "a goat", "than": "a monkey",
    "dau": "a rooster", "tuat": "a dog", "hoi": "a pig",
}
KIEU = {
    "dongho": ("Vietnamese Dong Ho folk woodblock print of {a}, bold black carved outlines, flat traditional mineral colors "
               "(vermilion red, ochre yellow, leaf green, indigo), printed on cream diep paper with subtle shimmering seashell texture, "
               "the whole animal centered with margin around it, a few simple folk decorative motifs"),
    "dong": ("round antique bronze medallion with {a} in high relief, polished gold-bronze metal with dark patina in the recesses, "
             "ornate cloud pattern border ring, centered on a plain deep dark background, soft studio light, highly detailed, viewed straight on from the front (flat, not tilted), "
             "the medallion fills most of the image, the inner field shows only the animal and clouds, no inscription anywhere on the medallion"),
    "mau_nuoc": ("delicate watercolor and ink painting of {a}, soft fluid ink lines, gentle color washes, on cream rice paper, "
                 "lots of empty space, the whole animal centered, elegant and calm"),
    "son_mai": ("Vietnamese lacquer painting (son mai) of {a}, gold leaf and crushed eggshell inlay on glossy deep red and black lacquer, "
                "the whole animal centered, ornamental, rich and luxurious"),
}
CAM = "absolutely no text, no letters, no Chinese characters, no calligraphy, no watermark, no signature, no frame text"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kieu", default=",".join(KIEU))
    ap.add_argument("--con", default="suu,mao,ngo")
    ap.add_argument("--thu-muc", default="thu")
    a = ap.parse_args()
    out = os.path.join(os.path.dirname(__file__), "assets", "con-giap", a.thu_muc)
    os.makedirs(out, exist_ok=True)
    for k in a.kieu.split(","):
        for c in a.con.split(","):
            f = os.path.join(out, f"{k}-{c}.png")
            if os.path.exists(f):
                continue
            prompt = KIEU[k].format(a=CON[c]) + ". " + CAM
            try:
                r = call(IMG, {"prompt": prompt, "steps": 8})
            except HetHanMuc as e:
                print("Hết hạn mức Cloudflare hôm nay:", e); return
            except Exception as e:
                print("Lỗi", k, c, e); continue
            Image.open(io.BytesIO(base64.b64decode(r["image"]))).convert("RGB").save(f)
            print("Đã vẽ", f, flush=True)


if __name__ == "__main__":
    main()
