"""Vẽ thử nhân vật "mèo thần tài" của Linh Cơ (dẫn chuyện cho video hướng dẫn tử vi) bằng Cloudflare Workers AI.

Mỗi mẫu là một kiểu nét vẽ + màu lông + trang phục; mỗi mẫu vẽ vài bản để chọn. Nhân vật vẽ mới hoàn toàn,
không theo nhân vật có bản quyền nào. Ra: thư mục out-meo/ gồm từng ảnh (PNG) và một ảnh tổng có đánh số để chọn.
Dùng: python ve_meo.py [--mau A,B,...] [--ban 2] [--gui]   (--gui: gửi ảnh tổng + từng ảnh qua Gmail)
Cần CF_ACCOUNT_ID, CF_AI_TOKEN; gửi thư cần GMAIL_USER, GMAIL_APP_PASSWORD, MAIL_TO.
"""
import argparse, base64, io, os, smtplib, sys
from email.message import EmailMessage
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
from ve_anh import call, HetHanMuc, IMG  # dùng chung cách gọi Cloudflare

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out-meo")

# Phần chung: một nhân vật, đứng thẳng, nền trơn sáng (để đặt lên video), thân thiện, không chữ.
CHUNG = ("a single original cute mascot character, a friendly Vietnamese lucky cat god of wealth (meo than tai), "
         "standing upright on two legs, full body visible from head to feet, centered, plain clean off-white background, "
         "warm friendly smile, big expressive eyes, wearing a Vietnamese red ao dai tunic with gold trim and a small traditional "
         "khan xep turban hat, a round gold coin pendant on the chest")
CAM = ("original design, not based on any existing cartoon character, absolutely no text, no letters, no Chinese characters, "
       "no calligraphy, no watermark, no signature, no logo")
MAU = {
    "A": ("3D Pixar-style render, soft studio lighting, glossy, adorable chibi proportions, golden orange tabby fur, "
          "raising one paw in a waving gesture, holding a folded paper fan in the other paw"),
    "B": ("flat vector sticker illustration, thick clean dark outline, bold simple shapes, vivid flat colors, "
          "white calico fur with orange and black patches, pointing one paw to the side like a teacher explaining"),
    "C": ("Vietnamese Dong Ho folk woodblock print style, bold black carved outlines, traditional mineral colors "
          "(vermilion, ochre, leaf green, indigo) on cream diep paper, chubby cream white cat, holding a gold ingot"),
    "D": ("soft watercolor and ink children's book illustration, gentle washes, delicate lines, "
          "grey tabby fur with white chest, holding an unrolled paper scroll and reading it"),
    "E": ("3D claymation plasticine style, handmade clay texture, soft rounded shapes, warm lighting, "
          "golden yellow fur, both paws raised in a happy cheering pose"),
    "F": ("2D anime chibi cel-shaded style, clean lineart, bright cheerful colors, "
          "white fur with ginger ears and tail, one paw raised beckoning, a red string bracelet on the paw"),
    "G": ("elegant semi-realistic digital painting, rich detail, dignified wise scholar look, small round spectacles, "
          "silver-white long fur, holding a brush pen and a book, calm knowing smile"),
    "H": ("cute kawaii mascot logo style, very round head and small body, pastel cream and coral palette, soft shading, "
          "black and white tuxedo fur, hugging a big gold coin"),
}


def ve(ma, so):
    prompt = f"{CHUNG}, {MAU[ma]}. {CAM}"
    r = call(IMG, {"prompt": prompt[:2000], "steps": 8})  # mô hình không nhận seed; mỗi lần gọi ra một bản khác
    return Image.open(io.BytesIO(base64.b64decode(r["image"]))).convert("RGB")


def tong(anh):
    """Ảnh tổng: lưới có đánh số A1, A2… để chọn."""
    cot = 4
    o = 300
    hang = (len(anh) + cot - 1) // cot
    sheet = Image.new("RGB", (cot * o, hang * (o + 40)), "white")
    d = ImageDraw.Draw(sheet)
    try:
        f = ImageFont.truetype("DejaVuSans-Bold.ttf", 28)
    except OSError:
        f = ImageFont.load_default()
    for i, (ten, im) in enumerate(anh):
        x, y = (i % cot) * o, (i // cot) * (o + 40)
        sheet.paste(im.resize((o, o)), (x, y))
        d.text((x + 10, y + o + 4), ten, fill="black", font=f)
    return sheet


def gui(files, sheet):
    user, pw = os.environ["GMAIL_USER"], os.environ["GMAIL_APP_PASSWORD"].replace(" ", "")
    msg = EmailMessage()
    msg["Subject"] = "[MẪU] Linh Cơ – nhân vật mèo thần tài, chọn mẫu"
    msg["From"] = user
    msg["To"] = os.environ.get("MAIL_TO") or user
    mo_ta = "\n".join(f"{k}: {v.split(',')[0]}" for k, v in MAU.items())
    msg.set_content("Các mẫu mèo thần tài vẽ thử cho video hướng dẫn tử vi. Ảnh tổng có đánh số (A1, A2, B1…); "
                    "từng ảnh đính kèm bên dưới.\n\n" + (os.environ.get("GHI_CHU", "") + "\n\n" if os.environ.get("GHI_CHU") else "") +
                    "Kiểu vẽ:\n" + mo_ta +
                    "\n\nTrả lời số mẫu bạn thích (có thể chọn vài mẫu để vẽ thêm tư thế).")
    buf = io.BytesIO(); sheet.save(buf, "JPEG", quality=85)
    msg.add_attachment(buf.getvalue(), maintype="image", subtype="jpeg", filename="meo-than-tai-tong.jpg")
    for ten, p in files:
        b = io.BytesIO(); Image.open(p).save(b, "JPEG", quality=88)
        msg.add_attachment(b.getvalue(), maintype="image", subtype="jpeg", filename=f"meo-{ten}.jpg")
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as s:
        s.login(user, pw)
        s.send_message(msg)
    print("Đã gửi thư", len(files), "ảnh")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mau", default=",".join(MAU))
    ap.add_argument("--ban", type=int, default=2)
    ap.add_argument("--gui", action="store_true")
    ap.add_argument("--chi-gui", action="store_true", help="không vẽ, gửi lại các ảnh đã có trong out-meo/")
    a = ap.parse_args()
    if a.chi_gui:
        files = sorted((os.path.basename(p)[4:-4], os.path.join(OUT, p)) for p in os.listdir(OUT) if p.startswith("meo-") and p.endswith(".png"))
        if not files:
            sys.exit("Không có ảnh trong out-meo/")
        gui(files, Image.open(os.path.join(OUT, "tong.jpg")))
        return
    os.makedirs(OUT, exist_ok=True)
    anh, files = [], []
    for ma in a.mau.split(","):
        for so in range(1, a.ban + 1):
            ten = f"{ma}{so}"
            try:
                im = ve(ma, so)
            except HetHanMuc as e:
                print("Hết hạn mức Cloudflare hôm nay:", e); break
            except Exception as e:
                print("Lỗi", ten, e); continue
            p = os.path.join(OUT, f"meo-{ten}.png")
            im.save(p)
            anh.append((ten, im)); files.append((ten, p))
            print("Đã vẽ", ten, flush=True)
    if not anh:
        sys.exit("Không vẽ được ảnh nào")
    sheet = tong(anh)
    sheet.save(os.path.join(OUT, "tong.jpg"), quality=88)
    if a.gui:
        gui(files, sheet)


if __name__ == "__main__":
    main()
