"""Vẽ thử biểu tượng cho các ô công cụ trên linhco.vn bằng Cloudflare Workers AI.
Hai kiểu: dong (tem đồng như 12 con giáp) và son_mai (tem sơn mài tròn, nền theo màu ý nghĩa của ô).
Dùng: python ve_bieu_tuong.py --kieu dong,son_mai --o la_so,van_khan [--thu-muc thu]
Ảnh vuông 1024 px lưu ở assets/bieu-tuong/<thư mục>/<kiểu>-<ô>.png. Ảnh đã có thì bỏ qua."""
import argparse, base64, io, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from ve_anh import call, HetHanMuc, IMG

# ô: (vật thể, màu nền sơn mài theo ý nghĩa)
O = {
    "la_so": ("an open paper scroll with a crescent moon and small stars above it", "deep vermilion red"),
    "chon_ngay": ("a traditional tear-off paper calendar block with a small sun", "deep vermilion red"),
    "van_khan": ("three burning incense sticks standing in a round bronze incense burner, thin smoke rising", "golden amber yellow"),
    "sam_le": ("a lacquered offering tray with a pyramid of fruits and a small vase of flowers", "golden amber yellow"),
    "tuoi_cuoi": ("a pair of wedding rings resting on a heart-shaped betel leaf with an areca nut", "deep vermilion red"),
    "hop_tac": ("two hands in a firm handshake", "deep jade green"),
    "la_ban": ("a round feng shui compass with concentric rings and a needle, no characters on it", "deep jade green"),
    "huong_nha": ("a small traditional Vietnamese house with a curved tiled roof", "deep jade green"),
    "nam_sinh_con": ("a sleeping swaddled baby in a small bamboo cradle", "soft lotus pink"),
    "day_thang": ("a small birthday offering tray with a sticky rice cake and a sweet soup bowl", "soft lotus pink"),
}
KIEU = {
    "dong": ("round antique bronze medallion with {a} in high relief, polished gold-bronze metal with dark patina in the recesses, "
             "ornate cloud pattern border ring, centered on a plain deep dark background, soft studio light, highly detailed, "
             "viewed straight on from the front (flat, not tilted), the medallion fills most of the image, simple and readable at small size"),
    "son_mai": ("round Vietnamese lacquer (son mai) medallion, glossy {c} lacquer background, {a} drawn in gold leaf inlay with a little "
                "crushed eggshell, thin gold border ring, centered on a plain dark background, viewed straight on, "
                "the medallion fills most of the image, bold simple shapes that stay readable at small icon size"),
}
CAM = "absolutely no text, no letters, no Chinese characters, no calligraphy, no watermark, no signature"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kieu", default=",".join(KIEU))
    ap.add_argument("--o", default=",".join(O))
    ap.add_argument("--thu-muc", default="thu")
    a = ap.parse_args()
    out = os.path.join(os.path.dirname(__file__), "assets", "bieu-tuong", a.thu_muc)
    os.makedirs(out, exist_ok=True)
    for k in a.kieu.split(","):
        for o in a.o.split(","):
            f = os.path.join(out, f"{k}-{o}.png")
            if os.path.exists(f):
                continue
            vat, mau = O[o]
            prompt = KIEU[k].format(a=vat, c=mau) + ". " + CAM
            try:
                r = call(IMG, {"prompt": prompt, "steps": 8})
            except HetHanMuc as e:
                print("Hết hạn mức Cloudflare hôm nay:", e); return
            except Exception as e:
                print("Lỗi", k, o, e); continue
            Image.open(io.BytesIO(base64.b64decode(r["image"]))).convert("RGB").save(f)
            print("Đã vẽ", f, flush=True)


if __name__ == "__main__":
    main()
