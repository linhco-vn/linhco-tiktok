"""Vẽ ảnh nền cho video chủ đề (topics/*.txt, khối '### VIDEO: <tid>') bằng Cloudflare Workers AI.
Mỗi dòng 'ẢNH:' là một ảnh, lưu assets/topics/<tid>/01.jpg, 02.jpg… Ảnh đã có thì bỏ qua (vẽ bù phần thiếu).
Dùng: python ve_chu_de.py tet27-tao [tet27-xong-dat …]   (cần CF_ACCOUNT_ID, CF_AI_TOKEN)"""
import glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ve_anh import mo_ta, ve, HetHanMuc

HERE = os.path.dirname(os.path.abspath(__file__))


def anh_cua(tid):
    for f in sorted(glob.glob(os.path.join(HERE, "topics", "*.txt"))):
        khoi = open(f, encoding="utf-8").read().split("### VIDEO:")
        for k in khoi[1:]:
            if k.split("\n", 1)[0].strip() == tid:
                return [ln.split(":", 1)[1].strip() for ln in k.splitlines() if ln.startswith("ẢNH:")]
    sys.exit(f"Không thấy video chủ đề {tid}")


def main():
    for tid in sys.argv[1:]:
        out = os.path.join(HERE, "assets", "topics", tid)
        os.makedirs(out, exist_ok=True)
        for i, cau in enumerate(anh_cua(tid), 1):
            f = os.path.join(out, f"{i:02d}.jpg")
            if os.path.exists(f):
                continue
            try:
                ve(mo_ta(cau)).save(f, quality=90)
                print("Đã vẽ", f, flush=True)
            except HetHanMuc as e:
                print("Hết hạn mức Cloudflare hôm nay, mai vẽ tiếp:", e); return
            except Exception as e:
                print("Lỗi", tid, i, e)


if __name__ == "__main__":
    main()
