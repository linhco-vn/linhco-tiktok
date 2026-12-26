"""Tự vẽ ảnh nền cho video lịch hằng ngày bằng Cloudflare Workers AI (thay cho làm tay trên ChatGPT).

- Đọc kịch bản trong stories/*.txt. Số ảnh một ngày = 1 (mở đầu) + số cảnh [chuyện] + 1 (cả phần lịch dùng chung),
  đúng cách render.py đổi ảnh. Ngày đã có đủ ảnh thì bỏ qua; có thiếu (vd tự làm 01, 02 cho ngày lễ) thì vẽ bù phần còn lại.
- Lời đọc tiếng Việt được mô hình ngôn ngữ của Workers AI đổi thành mô tả cảnh tiếng Anh, rồi FLUX.1 schnell vẽ.
- Không ghi đè ảnh đã có (ảnh làm tay vẫn giữ nguyên).

Dùng:
  python ve_anh.py                      # vẽ trước cho 9 ngày tới còn thiếu ảnh (lưu vào assets/days để rà)
  python ve_anh.py --tu 2026-12-21 --den 2026-12-31
  python ve_anh.py --ngay 2026-12-21    # chỉ một ngày (job video gọi trước khi dựng)
  python ve_anh.py --thu 2026-12-20     # vẽ thử vào out-thu/, không đụng assets/
Cần biến môi trường CF_ACCOUNT_ID, CF_AI_TOKEN (GitHub Secrets).
"""
import argparse, base64, datetime as dt, glob, io, json, os, re, sys, time, urllib.error, urllib.request
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ACC = os.environ.get("CF_ACCOUNT_ID") or os.environ.get("CLOUDFLARE_ACCOUNT_ID", "")
TOK = os.environ.get("CF_AI_TOKEN") or os.environ.get("CLOUDFLARE_API_TOKEN", "")
API = f"https://api.cloudflare.com/client/v4/accounts/{ACC}/ai/run/"
# Từ 1/12/2026: ngày nào thiếu ảnh (kể cả ngày đã có ảnh ChatGPT nhưng chưa đủ số cảnh) thì máy vẽ bù phần còn thiếu.
BAT_DAU_CLOUDFLARE = dt.date(2026, 12, 1)
LLM = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct"]
IMG = "@cf/black-forest-labs/flux-1-schnell"
STYLE = ("realistic photography, Vietnam, natural light, warm and peaceful mood, rich but natural colors, fine detail, "
         "vertical composition with the main subject in the center, absolutely no text, no letters, no writing, no Chinese characters, "
         "no calligraphy, no signboards with words, no watermark, no flags, no weapons, no faces")
SYS = ("You write prompts for an image generator. Read one Vietnamese narration line from a daily lunar-calendar video "
       "and describe ONE calm, beautiful photo that fits its mood, set in Vietnam: countryside, rivers, rice fields, pagodas, "
       "temples, traditional houses, lotus, Tet flowers, sky, seasons, everyday village life seen from a distance. "
       "Use symbolic scenery for historical or political events, never soldiers, flags or weapons. "
       "Answer with only the English description, 20 to 40 words, no quotes.")


class HetHanMuc(Exception):
    """Cloudflare báo hết hạn mức miễn phí trong ngày: dừng cả lượt, không thử tiếp."""


def call(model, body):
    req = urllib.request.Request(API + model, data=json.dumps(body).encode(),
                                 headers={"Authorization": f"Bearer {TOK}", "Content-Type": "application/json"})
    for lan in range(3):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            if d.get("success"):
                return d["result"]
            raise RuntimeError(str(d.get("errors"))[:300])
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")[:300]
            if "daily free allocation" in msg or "neurons" in msg:
                raise HetHanMuc(msg)
            if e.code in (429, 500, 502, 503) and lan < 2:
                time.sleep(5 * (lan + 1)); continue
            raise RuntimeError(f"HTTP {e.code}: {msg}")


def mo_ta(cau):
    for m in LLM:
        try:
            r = call(m, {"messages": [{"role": "system", "content": SYS}, {"role": "user", "content": cau}], "max_tokens": 120})
            t = (r.get("response") or "").strip().strip('"')
            if t:
                return t
        except HetHanMuc:
            raise
        except Exception as e:
            print("  LLM lỗi", m, e, flush=True)
    return "peaceful Vietnamese countryside at dawn, rice fields, mist, a small pagoda roof in the distance"


SYS_NGAY = ("You plan the photos for one short daily lunar-calendar video set in Vietnam. You get the numbered Vietnamese "
    "narration lines. Write ONE photo description per line (same count, same order). "
    "MOST IMPORTANT: each photo must show what its own line is about, so a viewer instantly sees the link: the concrete object, "
    "activity, place or custom the line names (opening a shop -> a wooden shop door being opened with fresh flowers; "
    "wedding -> betel and areca trays and red wedding gift boxes; building a house -> bricks and a new house frame; "
    "planting trees -> hands planting a sapling; moving house -> belongings packed in a new home; travel -> a road or boat departing; "
    "funeral or burial -> incense smoke over a quiet field; good hours -> sunrise or a clock-like sundial in a courtyard; "
    "a zodiac animal -> that animal in a Vietnamese setting; folk paintings -> colourful Dong Ho style woodblock prints without text; "
    "worship on the first or fifteenth lunar day -> an ancestral altar with incense, fruit and flowers; full moon -> moon over a village). "
    "Altars, offerings, pagodas, shops, markets, lanterns and village streets ARE allowed, but with NO visible writing: "
    "no couplets, no calligraphy panels, no signboards, no banners, no labels, no book pages. NEVER mention signs, notices, "
    "posters, lanterns with characters or anything written in the description. For things to AVOID, show a calm everyday alternative scene, not a warning. "
    "When a line is abstract, show the everyday Vietnamese scene that the custom is about. "
    "Keep it Vietnamese (not Chinese or Japanese style). After relevance, vary framing (close-up, medium, wide) and time of day. "
    "For historical, political or person-related lines use a symbolic still-life or landscape: never soldiers, flags, weapons, "
    "portraits or real people. People only from behind, as small far figures, or just their hands; never a face. Describe only what is visible, "
    "no abstract words. Each description 20-35 English words. Answer ONLY a JSON array of strings.")


def mo_ta_ngay(cau, ngay=""):
    noi = "\n".join(f"{i + 1}. {c}" for i, c in enumerate(cau))
    for m in LLM:
        try:
            r = call(m, {"messages": [{"role": "system", "content": SYS_NGAY}, {"role": "user", "content": noi}], "max_tokens": 900})
            txt = r.get("response")
            arr = txt if isinstance(txt, list) else json.loads(re.search(r"\[.*\]", txt, re.S).group(0))
            arr = [str(x).strip() for x in arr if str(x).strip()]
            if len(arr) >= len(cau):
                return arr[:len(cau)]
            print("  LLM trả thiếu cảnh", len(arr), "/", len(cau), flush=True)
        except HetHanMuc:
            raise
        except Exception as e:
            print("  LLM (cả ngày) lỗi", m, e, flush=True)
    return [mo_ta(c) for c in cau]


def ve(prompt):
    r = call(IMG, {"prompt": f"{prompt}. {STYLE}"[:2000], "steps": 6})
    im = Image.open(io.BytesIO(base64.b64decode(r["image"]))).convert("RGB")
    w, h = im.size  # ảnh vuông -> cắt dọc 9:16 ở giữa
    nw = int(h * 9 / 16)
    return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h)).resize((720, 1280), Image.LANCZOS)


MUA = {12: "mùa đông miền Bắc, trời se lạnh, sương sớm", 1: "cuối đông, không khí chuẩn bị Tết", 2: "mùa xuân, Tết và lễ hội đầu năm",
       3: "mùa xuân, mưa phùn, cây đâm chồi", 4: "cuối xuân, hoa loa kèn, nắng nhẹ", 5: "đầu hè, hoa phượng, lúa chín",
       6: "mùa hè, nắng vàng, sen nở", 7: "giữa hè, mưa rào, đồng xanh", 8: "cuối hè, mùa Vu Lan",
       9: "mùa thu, Trung thu, trời trong xanh", 10: "mùa thu, hoa sữa, lúa chín vàng", 11: "đầu đông, hoa cúc, gió heo may"}


def mo_dau_thuong(iso):
    """Ngày không có kịch bản viết sẵn (video mẫu): 1 ảnh mở đầu theo mùa + 1 ảnh phần lịch, đúng cách render.py đổi ảnh."""
    d = dt.date.fromisoformat(iso)
    return [f"Mở đầu video lịch âm ngày {d.day}/{d.month}: một buổi sáng bình yên ở Việt Nam, {MUA[d.month]}.", LICH]


LICH = "Phần lịch cuối video: giờ tốt, việc nên làm, nên tránh trong ngày. Cảnh tĩnh lặng, ấm áp, nhẹ nhàng."
TOI_DA = 18
# Từ 8/12/2026 mỗi thẻ lịch có ảnh riêng, xếp SAU các ảnh cũ để ảnh đã có (ChatGPT, đã vẽ) vẫn đúng chỗ:
# [mở đầu] [chuyện…] [phần lịch/kết] [nên làm] [nên tránh] [giờ tốt] [tuổi xung] [hướng] [ảnh bìa]. script.py chia ảnh đúng thứ tự này.
THE = [("nên làm", "Minh họa việc NÊN LÀM hôm nay: "), ("nên tránh", "Minh họa việc NÊN TRÁNH hôm nay (cảnh nhẹ nhàng, không u ám): "),
       ("giờ tốt", "Minh họa giờ đẹp trong ngày, ánh sáng đúng buổi được nhắc: "), ("tuổi xung", "Minh họa con giáp BỊ XUNG (con vật đứng ngay sau chữ 'xung tuổi', không phải con giáp của ngày), đặt trong khung cảnh làng quê Việt Nam: "),
       ("hướng", "Minh họa hướng xuất hành, con đường mở ra phía trước: ")]


def kich_ban(le=False):
    """{ngày: [lời cho từng ảnh]} theo đúng thứ tự script.py/render.py dùng ảnh.
    le=True: kịch bản video ngày lễ (stories/dac-biet-*.txt); le=False: kịch bản video lịch hằng ngày."""
    out = {}
    for f in sorted(glob.glob(os.path.join(HERE, "stories", "*.txt"))):
        if os.path.basename(f).startswith("dac-biet") != le:
            continue
        txt = open(f, encoding="utf-8").read()
        for block in re.split(r"^### NGÀY: ", txt, flags=re.M)[1:]:
            block = block.split("\n### ", 1)[0]  # khối "### TIKTOK:" (bản TikTok riêng, dùng chung ảnh) không tính vào
            iso = block.split("\n", 1)[0].strip()
            tieu_de = (re.search(r"^TIÊU ĐỀ: (.*)$", block, re.M) or [None, ""])[1].strip()
            canh = [(k.strip(), t.strip()) for k, t in re.findall(r"^CẢNH \[([^\]]+)\]: (.*)$", block, re.M)]
            dau = [t for k, t in canh[:1] if k in ("mở đầu", "tiêu đề")] or [tieu_de]
            chuyen = [t for k, t in canh if k == "chuyện"]
            the = [k for k, _ in canh if k not in ("mở đầu", "tiêu đề", "chuyện")]
            cua = dict(canh)
            ket = f"Cảnh cuối video, ấm cúng, gần gũi: {cua['kết']}" if not le and "kết" in cua else LICH
            ds = dau + chuyen + ([ket] if the else [])
            if not le and the:
                ds += [tien_to + cua[k] for k, tien_to in THE if k in cua]
                ds.append(f"Ảnh bìa đầu video lịch hôm nay, gợi đúng chủ đề '{tieu_de}': {dau[0]}")
            out[iso] = ds[:TOI_DA]
    return out


def ve_lai(iso, so):
    """Vẽ lại các ảnh số `so` (đánh từ 1) của ngày iso: viết lại mô tả cả ngày theo lệnh mới rồi chỉ vẽ đè những ảnh đó."""
    cau = kich_ban().get(iso)
    thu_muc = os.path.join(HERE, "assets", "days", iso)
    if not cau or not so:
        print(iso, "không có kịch bản hoặc chưa chọn ảnh"); return
    cac_mo_ta = mo_ta_ngay(cau, iso)
    f_mt = os.path.join(thu_muc, "mo-ta.json")
    cu = {m["anh"]: m for m in (json.load(open(f_mt, encoding="utf-8")) if os.path.exists(f_mt) else [])}
    for k in so:
        if not 1 <= k <= len(cau):
            continue
        ve(cac_mo_ta[k - 1]).save(os.path.join(thu_muc, f"{k:02d}.jpg"), quality=86)
        cu[f"{k:02d}.jpg"] = {"anh": f"{k:02d}.jpg", "loi_doc": cau[k - 1], "mo_ta": cac_mo_ta[k - 1]}
        print(f"{iso} {k:02d} (vẽ lại): {cac_mo_ta[k - 1]}", flush=True)
    json.dump([cu[x] for x in sorted(cu)], open(f_mt, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tu"); ap.add_argument("--den"); ap.add_argument("--thu"); ap.add_argument("--ngay")
    ap.add_argument("--lai", help="vẽ lại ảnh của một ngày, vd 2026-12-09"); ap.add_argument("--so", help="số ảnh cần vẽ lại, vd 5,8,10")
    a = ap.parse_args()
    if a.lai:
        if not ACC or not TOK:
            print("Chưa có khóa Cloudflare – bỏ qua"); return
        ve_lai(a.lai, [int(x) for x in (a.so or "").split(",") if x.strip().isdigit()]); return
    if not ACC or not TOK:
        print("Chưa có khóa Cloudflare (CF_ACCOUNT_ID / CF_AI_TOKEN) – bỏ qua vẽ ảnh"); return
    kb, kb_le = kich_ban(), kich_ban(le=True)
    if a.thu:
        ngay, goc, goc_le = [a.thu], os.path.join(HERE, "out-thu"), os.path.join(HERE, "out-thu", "le")
    else:
        today = (dt.datetime.utcnow() + dt.timedelta(hours=7)).date()  # giờ Việt Nam
        if a.ngay:
            tu = den = dt.date.fromisoformat(a.ngay)
        else:
            tu = dt.date.fromisoformat(a.tu) if a.tu else today + dt.timedelta(days=1)
            # 9 ngày: thứ 7 gửi video cả tuần sau (thứ 2 → chủ nhật = +2 → +8 ngày), nên ảnh phải xong trước đó ít nhất 1 ngày.
            den = dt.date.fromisoformat(a.den) if a.den else today + dt.timedelta(days=9)
        tu = max(tu, BAT_DAU_CLOUDFLARE)  # trước mốc này không vẽ bù
        dac_biet = set()
        f = os.path.join(HERE, "special_days.txt")
        if os.path.exists(f):
            dac_biet = {x for x in open(f, encoding="utf-8").read().split() if re.match(r"\d{4}-\d{2}-\d{2}$", x)}
        ngay = [(tu + dt.timedelta(days=i)).isoformat() for i in range((den - tu).days + 1)]
        goc, goc_le = os.path.join(HERE, "assets", "days"), os.path.join(HERE, "assets", "le")
    if a.thu:
        dac_biet = set()
    viec = []  # (ngày, thư mục ảnh, lời cho từng ảnh): video hằng ngày, và video lễ nếu ngày đó có
    for iso in ngay:
        if iso not in dac_biet:  # special_days.txt: không làm video lịch tự động hôm đó (video lễ vẫn làm)
            viec.append((iso, os.path.join(goc, iso), kb.get(iso) or mo_dau_thuong(iso)))
        # Video ngày lễ: ảnh do người dùng tự làm bằng công cụ khác, máy KHÔNG vẽ.
    lam = 0
    het = False
    for iso, thu_muc, cau in viec:
        if het:
            break
        if not cau:
            print(iso, "không có kịch bản – bỏ qua"); continue
        co = [] if a.thu else sorted(glob.glob(os.path.join(thu_muc, "*.jpg")))
        if len(co) >= len(cau):
            print(iso, f"đã đủ {len(co)} ảnh – bỏ qua"); continue
        os.makedirs(thu_muc, exist_ok=True)
        ghi = []
        try:
            cac_mo_ta = mo_ta_ngay(cau, iso)
        except HetHanMuc as e:
            print("HẾT HẠN MỨC CLOUDFLARE – dừng lượt vẽ:", str(e)[:160], flush=True); break
        for k in range(len(co) + 1, len(cau) + 1):  # ảnh tự làm giữ nguyên, chỉ vẽ phần còn thiếu
            c, p = cau[k - 1], cac_mo_ta[k - 1]
            try:
                ve(p).save(os.path.join(thu_muc, f"{k:02d}.jpg"), quality=86)
            except HetHanMuc as e:
                print("HẾT HẠN MỨC CLOUDFLARE – dừng lượt vẽ:", str(e)[:160], flush=True); het = True; break
            except Exception as e:
                print(f"{iso} {k:02d}: lỗi vẽ {e}", flush=True); break
            ghi.append({"anh": f"{k:02d}.jpg", "loi_doc": c, "mo_ta": p})
            print(f"{iso} {k:02d}: {p}", flush=True)
        # Ghi lại lời đọc + mô tả đã dùng cho từng ảnh vẽ, để rà soát (render chỉ đọc *.jpg nên tệp này không ảnh hưởng video).
        if ghi:
            f_mt = os.path.join(thu_muc, "mo-ta.json")
            cu = json.load(open(f_mt, encoding="utf-8")) if os.path.exists(f_mt) and not a.thu else []
            json.dump(cu + ghi, open(f_mt, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            lam += 1
    print("Đã vẽ", lam, "ngày")


if __name__ == "__main__":
    main()

# chạy thử sau khi thêm khóa Cloudflare
