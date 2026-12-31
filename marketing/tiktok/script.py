"""Soạn kịch bản video ngày từ dữ liệu lịch Linh Cơ.

Mọi số liệu lấy từ day.json (bộ tính chung của app và web); file này chỉ ghép câu theo mẫu.
Mỗi dòng có: scene (cảnh hình), sub (phụ đề hiển thị), tts (câu đưa vào giọng đọc).
Dùng: python script.py day.json > script.json
"""
import datetime as dt
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LABEL = {"mở đầu": "title", "chuyện": "story", "giờ tốt": "hours", "nên làm": "do", "nên tránh": "avoid",
         "tuổi xung": "xung", "hướng": "dir", "kết": "cta", "thế nào": "nay"}

# Thay cách đọc cho giọng đọc: tên miền, ký hiệu dễ bị đọc sai.
SAY = [
    ("linhco.vn", "linh cơ chấm vê en"),
    ("UNESCO", "u nét xcô"),
    ("B-52", "B năm mươi hai"),
    ("Paris", "Pa ri"),
    ("AIDS", "ết"),
    ("HIV", "hát i vê"),
    ("–", ", "),
    ("—", ", "),
    ("·", ", "),
    ("/", " tháng "),
]


DV = "không một hai ba bốn năm sáu bảy tám chín".split()


def so_chu(n: int) -> str:
    """Đọc số nguyên thành chữ (kiểu nói thường: 2002 = hai nghìn lẻ hai, 2026 = hai nghìn hai mươi sáu)."""
    if n < 10:
        return DV[n]
    if n < 20:
        return "mười" + ("" if n == 10 else " " + ("lăm" if n % 10 == 5 else DV[n % 10]))
    if n < 100:
        c, d = divmod(n, 10)
        tail = {0: "", 1: " mốt", 4: " tư", 5: " lăm"}.get(d, " " + DV[d])
        return DV[c] + " mươi" + tail
    if n < 1000:
        c, r = divmod(n, 100)
        return DV[c] + " trăm" + ("" if r == 0 else " lẻ " + DV[r] if r < 10 else " " + so_chu(r))
    if n < 1_000_000:
        c, r = divmod(n, 1000)
        return so_chu(c) + " nghìn" + ("" if r == 0 else " lẻ " + DV[r] if r < 10 else " " + so_chu(r))
    c, r = divmod(n, 1_000_000)
    return so_chu(c) + " triệu" + ("" if r == 0 else " " + so_chu(r))


def doc_so(text: str) -> str:
    """Phụ đề viết số (19/12/1946, 20 giờ 03 phút, 89%), giọng đọc đọc thành chữ."""
    n = lambda x: so_chu(int(x))
    text = re.sub(r"\b(\d{1,2})/(\d{1,2})/(\d{4})\b", lambda m: f"{n(m[1])} tháng {n(m[2])} năm {n(m[3])}", text)
    text = re.sub(r"\b(\d{1,2})/(\d{1,2})\b", lambda m: f"{n(m[1])} tháng {n(m[2])}", text)
    text = re.sub(r"\b(\d+)\s?%", lambda m: f"{n(m[1])} phần trăm", text)
    text = re.sub(r"\b(\d+)h(\d{2})?\b", lambda m: f"{n(m[1])} giờ" + (f" {n(m[2])} phút" if m[2] and int(m[2]) else ""), text)
    text = re.sub(r"\d+(?:\.\d{3})+", lambda m: n(m[0].replace(".", "")), text)
    return re.sub(r"\d+", lambda m: n(m[0]), text)


def say(text: str) -> str:
    for a, b in SAY:
        if a == "/":
            text = doc_so(text)  # ngày tháng dạng số đọc trước, "/" còn lại (nếu có) mới đọc là "tháng"
        text = text.replace(a, b)
    return " ".join(doc_so(text).split())


def lunar_month(m: int, leap: bool) -> str:
    name = {1: "Giêng", 12: "Chạp"}.get(m, str(m))
    return f"tháng {name}{' nhuận' if leap else ''}"


def join_vi(items):
    items = [i for i in items if i]
    if len(items) <= 1:
        return "".join(items)
    return ", ".join(items[:-1]) + " và " + items[-1]


def pick(options, seed):
    return options[seed % len(options)]


def lower_first(s: str) -> str:
    return s[:1].lower() + s[1:] if s else s


def is_le(f):
    """Kịch bản video ngày lễ nằm trong stories/dac-biet-*.txt; các tệp khác là video lịch hằng ngày."""
    return os.path.basename(f).startswith("dac-biet")


HOI_RIENG = {}  # iso → (câu hỏi, câu trả lời) do kịch bản đặt riêng (dòng HỎI:/ĐÁP:), đè lên câu tự sinh
DAI_RIENG = {}  # iso → số âm tiết tối đa của video, do kịch bản đặt riêng (dòng "ĐỘ DÀI: 300") cho ngày đặc biệt
# Ngày có dòng "KHUÔN: MỚI" (31/12/2026, chủ dự án duyệt): câu mở → nên làm → nên tránh → [thế nào] → hướng → giờ đẹp
# → tuổi xung → chuyện → kết. Thẻ đọc đúng lời kịch bản (không tự thay giờ, không tự thêm câu "việc gấp").
KHUON_MOI = set()


def load_story(iso, le=False, tt=False):
    """Tìm câu chuyện viết sẵn cho ngày iso: le=True lấy kịch bản video lễ, le=False lấy kịch bản video hằng ngày.
    Dòng tùy chọn 'HỎI: …' và 'ĐÁP: …' đặt câu mở đầu riêng cho ngày đó (vd Chủ nhật mùa cưới).
    tt=True: lấy khối '### TIKTOK: <ngày>' (bản riêng cho TikTok, dùng chung ảnh với video lịch ngày đó)."""
    for f in sorted(glob.glob(os.path.join(HERE, "stories", "*.txt"))):
        if is_le(f) != le:
            continue
        txt = open(f, encoding="utf-8").read()
        for block in re.split(r"^### TIKTOK: " if tt else r"^### NGÀY: ", txt, flags=re.M)[1:]:
            if block.split("\n", 1)[0].strip() != iso:
                continue
            block = block.split("\n### ", 1)[0]  # khối TIKTOK/NGÀY khác ngay sau không lẫn vào
            title = (re.search(r"^TIÊU ĐỀ: (.*)$", block, re.M) or [None, ""])[1].strip()
            scenes = [(LABEL[a.strip()], b.strip()) for a, b in re.findall(r"^CẢNH \[([^\]]+)\]: (.*)$", block, re.M)]
            h, a = re.search(r"^HỎI: (.*)$", block, re.M), re.search(r"^ĐÁP: (.*)$", block, re.M)
            if h and a and not le:
                HOI_RIENG[iso] = (h[1].strip(), a[1].strip())
            if re.search(r"^KHUÔN: MỚI\s*$", block, re.M) and not le:
                KHUON_MOI.add(iso)
            dai = re.search(r"^ĐỘ DÀI: (\d+)\s*$", block, re.M)
            if dai and not le:
                DAI_RIENG[iso] = int(dai[1])
            return title, scenes
    return None


def kiem_anh(iso, lines):
    """Ảnh vẽ trước có mo-ta.json ghi lời đọc của từng ảnh. Câu chuyện kể phải đi đúng ảnh vẽ cho nó:
    sửa kịch bản (thêm/bớt câu) sau khi vẽ sẽ làm lệch cả ảnh bìa, thẻ lịch → dừng, không dựng video sai."""
    p = os.path.join(HERE, "assets", "days", iso, "mo-ta.json")
    if not os.path.exists(p):
        return
    import difflib
    mo = json.load(open(p, encoding="utf-8"))
    for ln in lines:
        i = ln.get("imgi")
        if ln["scene"] != "story" or i is None or i >= len(mo) or ln["sub"].startswith("Hôm nay là ") or ln.get("them"):
            continue
        cu = mo[i].get("loi_doc", "")
        if cu.startswith(("Cảnh cuối", "Minh họa", "Ảnh bìa")):
            sys.exit(f"Ảnh lệch lời {iso}: câu '{ln['sub'][:40]}' rơi vào ảnh {mo[i]['anh']} vẽ cho '{cu[:40]}'")
        if difflib.SequenceMatcher(None, cu.lower(), ln["sub"].lower()).ratio() < 0.5:
            sys.exit(f"Ảnh lệch lời {iso}: câu '{ln['sub'][:40]}' rơi vào ảnh {mo[i]['anh']} vẽ cho '{cu[:40]}'")


def images_for(iso, le=False):
    d = os.path.join(HERE, "assets", "le" if le else "days", iso)
    return sorted(glob.glob(os.path.join(d, "*.jpg")))


BUOI = [("buổi sáng", ("Mão", "Thìn", "Tỵ")), ("trưa chiều", ("Ngọ", "Mùi", "Thân")),
        ("buổi tối", ("Dậu", "Tuất", "Hợi")), ("đêm khuya", ("Tý", "Sửu", "Dần"))]


def gio_doc(d):
    """Câu đọc giờ hoàng đạo: đủ cả 6 giờ, chia theo buổi (giờ cụ thể đã hiện trên thẻ)."""
    tot = [h["chi"] for h in d["goodHours"]]
    parts = [f"{ten} có {join_vi([c for c in chi if c in tot])}" for ten, chi in BUOI if any(c in tot for c in chi)]
    if not parts:
        return ""
    return f"Giờ hoàng đạo hôm nay: {', '.join(parts)}."


# Việc về sức khỏe (chủ dự án 30/12/2026: "ốm thì phải đợi ngày mai mới được chữa à"): GIỮ trong nên làm
# ("nên chữa bệnh" vẫn đọc), chỉ BỎ khỏi nên tránh vì khuyên tránh chữa bệnh là vô lý. Bỏ ở lời đọc, thẻ và mô tả.
SUC_KHOE = ("chữa bệnh", "khám bệnh", "châm cứu", "uống thuốc", "bốc thuốc", "phẫu thuật", "mổ", "chữa trị", "trị bệnh")


def bo_suc_khoe(chuoi):
    return ", ".join(x.strip() for x in (chuoi or "").split(",") if x.strip() and not any(k in x.lower() for k in SUC_KHOE))


def build(d: dict, le=False, tt=False) -> dict:
    if not le:
        d = dict(d, shouldAvoid=bo_suc_khoe(d.get("shouldAvoid")))
    st = load_story(d["iso"], le, tt)
    if tt and not st:
        return None  # ngày này không có bản TikTok riêng: TikTok dùng chung video lịch
    if le:
        if not st or not images_for(d["iso"], True):
            return None  # không có kịch bản lễ, hoặc chưa có ảnh lễ (ảnh lễ do người dùng tự làm) → không làm video lễ
        n_anh, n_canh = len(images_for(d["iso"], True)), len(st[1])
        if n_anh != n_canh:  # thiếu/thừa ảnh thì ảnh sẽ lệch lời đọc → dừng, thư sẽ báo video lễ bị lỗi
            sys.exit(f"Video lễ {d['iso']}: có {n_anh} ảnh nhưng {n_canh} cảnh – cần mỗi cảnh đúng 1 ảnh trong assets/le/{d['iso']}/")
        d = dict(d, le=True, group="Ngày lễ – kỷ niệm")
    if st:
        title, scenes = st
        lines = []
        for kind, text in scenes:
            if kind == "hours" and not le and d["iso"] not in KHUON_MOI and gio_doc(d):  # đọc đủ cả 6 giờ tốt, không chỉ giờ ban ngày
                text = gio_doc(d)
            ln = {"scene": kind, "sub": text, "tts": say(text)}
            if kind == "title":
                ln["title"] = title
            lines.append(ln)
        hours = [h["chi"] for h in d["goodHours"]]
        do = [x.strip() for x in d["shouldDo"].split(",") if x.strip()]
        avoid = [x.strip() for x in d["shouldAvoid"].split(",") if x.strip()]
        imgs = images_for(d["iso"], le)
        if not le:
            lines = lich_truoc(d, title, lines, len(imgs), do, avoid)
            if not tt:  # bản TikTok viết lời khác, ảnh dùng chung theo thứ tự cảnh
                kiem_anh(d["iso"], lines)
        if le:
            hook = title + ("" if title[-1:] in ".!?…" else ".") + " " + scenes[0][1]
            s = d["solar"]
            cap = "\n".join([f"{hook} 🙏", "", f"📅 {d['weekday']} {s['day']}/{s['month']}/{s['year']}",
                              "👉 Lịch âm mỗi ngày tại linhco.vn", "",
                              "#ngayle #lichsuvietnam #vanhoaviet #tuhaoVietNam #linhco"])
            return {"day": d, "lines": lines, "images": imgs, "title": title, "caption": cap}
        else:  # dòng đầu mô tả khớp cách người xem gõ tìm: "hôm nay ngày ... nên làm gì"
            s = d["solar"]
            hoi = lines[0]["title"]
            hook = f"Lịch âm hôm nay {d['weekday']} {s['day']}/{s['month']}/{s['year']}. {hoi} {lines[0]['sub'].split('. ', 1)[-1]}"
        return {"day": d, "lines": lines, "images": imgs, "title": title, **({} if le else {"hoi": lines[0]["title"]}),
                "caption": caption(d, hook, hours, do, avoid)}
    return build_template(d)


# Lời lịch (khai trương, an táng…) nói lại cho gần với việc thường ngày. Chỉ diễn đạt lại, không thêm ý mới;
# từ nào không có ở đây thì giữ nguyên.
DE_HIEU = [
    (("khai trương",), "bắt đầu việc mới"),
    (("nhậm chức", "tuyển người"), "nhận việc mới"),
    (("cưới hỏi",), "việc hỷ"),
    (("ký kết", "giao dịch", "mua bán", "nhập hàng"), "mua bán, ký kết"),
    (("xuất hành", "đi xa"), "đi xa"),
    (("xây dựng", "sửa nhà", "sửa sang", "động thổ", "sửa tường"), "sửa sang nhà cửa"),
    (("an táng",), "việc tang"),
    (("kiện tụng", "tranh chấp"), "tranh chấp, kiện tụng"),
    (("dọn dẹp", "dọn bỏ"), "dọn dẹp nhà cửa"),
    (("dời nhà", "chuyển nhà", "nhập trạch"), "chuyển nhà"),
    (("cầu an", "cúng", "làm việc thiện"), "lễ bái, làm việc thiện"),
    (("nhập học",), "học hành"),
    (("việc mạo hiểm", "leo cao", "sông nước"), "việc mạo hiểm"),
]


def de_hieu(items, n):
    out = []
    for it in items:
        low = it.lower()
        if low.startswith(("việc trọng đại", "hợp với việc thường ngày")):
            continue  # câu chung, không hợp để gộp vào danh sách
        txt = next((v for keys, v in DE_HIEU if any(k in low for k in keys)), lower_first(it))
        if txt == "nhận việc mới" and "bắt đầu việc mới" in out or txt == "bắt đầu việc mới" and "nhận việc mới" in out:
            continue  # cùng một ý, không nói hai lần
        if txt not in out:
            out.append(txt)
    return out[:n]


# Ngày lễ lớn trong năm, đọc ở đầu video lịch hằng ngày (chỉ nêu tên, không kể chuyện: chuyện để video lễ riêng).
# Số liệu YouTube 12/2026: video lịch ghép lễ Tây, ngày kỷ niệm (Giáng sinh…) bị xem ít hẳn. Người xem đến để biết
# hôm nay nên làm gì, kiêng gì, nên video lịch chỉ nhắc dịp gắn với lịch âm, cúng bái; dương lịch chỉ giữ Tết Dương lịch.
LE_DUONG = {(1, 1): "Tết Dương lịch"}
LE_AM = {  # (ngày, tháng) âm lịch, chỉ tháng thường (không nhuận)
    (1, 1): "Mùng Một Tết Nguyên đán", (2, 1): "Mùng Hai Tết", (3, 1): "Mùng Ba Tết", (15, 1): "Tết Nguyên tiêu, Rằm tháng Giêng",
    (3, 3): "Tết Hàn thực", (10, 3): "Giỗ Tổ Hùng Vương", (15, 4): "Lễ Phật đản", (5, 5): "Tết Đoan ngọ",
    (7, 7): "Lễ Thất tịch", (15, 7): "Lễ Vu Lan, Rằm tháng Bảy", (15, 8): "Tết Trung thu", (15, 10): "Tết Hạ nguyên, Rằm tháng Mười",
    (23, 12): "ngày ông Công ông Táo về trời",
}


def ngay_le(d):
    """Các ngày lễ, tiết khí, mùng Một, Rằm rơi vào hôm nay (dương lịch và âm lịch)."""
    s, l = d["solar"], d["lunar"]
    out = []
    if (s["day"], s["month"]) in LE_DUONG:
        out.append(LE_DUONG[(s["day"], s["month"])])
    am = None if l.get("leap") else LE_AM.get((l["day"], l["month"]))
    nx = d.get("nextLunar") or {}
    if l["month"] == 12 and not l.get("leap") and nx.get("day") == 1 and nx.get("month") == 1:
        am = "ngày Tất niên, đêm nay Giao thừa"
    if am:
        out.append(am)
    elif l["day"] == 15:
        out.append(f"Rằm {lunar_month(l['month'], l['leap'])}")
    elif l["day"] == 1:
        out.append(f"mùng Một {lunar_month(l['month'], l['leap'])}")
    if d.get("solarTermStart") and d.get("solarTerm"):
        out.append(f"tiết {d['solarTerm']}")
    return out


def cau_mo(d, do, avoid):
    """Câu mở đầu: thứ, ngày, tốt hay xấu, hôm nay hợp gì, tránh gì (lấy từ dữ liệu lịch)."""
    s = d["solar"]
    cau = f"{d['weekday']}, {s['day']}/{s['month']}. "
    le = ngay_le(d)
    if le:
        cau += f"Hôm nay là {join_vi(le)}. "
    cau += "Ngày hoàng đạo, ngày tốt." if d["hoangDao"] else "Ngày hắc đạo, việc lớn nên thận trọng."
    if d.get("tamNuong"):
        cau += " Trùng ngày Tam Nương, việc lớn nên cân nhắc."
    hop, tranh = de_hieu(do, 2), de_hieu(avoid, 2)
    if hop:
        cau += f" Hôm nay hợp {join_vi(hop)}."
    if tranh:
        cau += f" Nên tránh {join_vi(tranh)}."
    for it in do + avoid:  # câu chung của lịch thì đọc nguyên văn
        if it.lower().startswith(("việc trọng đại", "hợp với việc thường ngày")):
            cau += f" {it[:1].upper() + it[1:]}."
    return cau


# Câu hỏi mở đầu (chữ lớn khung đầu + câu đọc đầu tiên): hỏi thẳng một việc người xem định làm hôm nay.
# Khóa là cách nói của de_hieu(); việc không có ở đây (việc tang, kiện tụng…) thì không đem ra hỏi.
HOI_VIEC = {
    "bắt đầu việc mới": "bắt đầu việc mới", "nhận việc mới": "nhận việc mới", "việc hỷ": "cưới hỏi",
    "mua bán, ký kết": "ký hợp đồng", "đi xa": "đi xa", "sửa sang nhà cửa": "sửa nhà",
"dọn dẹp nhà cửa": "dọn dẹp nhà cửa", "học hành": "nhập học",
    "lễ bái, làm việc thiện": "đi lễ, làm việc thiện", "chuyển nhà": "chuyển nhà",
}


def hoi_hom_qua():
    """Câu hỏi mở đầu của hôm qua (build.py ghi dữ liệu hôm qua vào tệp, đường dẫn trong biến HOM_QUA), để hôm nay không hỏi lại y hệt."""
    p = os.environ.get("HOM_QUA")
    if not p or not os.path.exists(p):
        return None
    try:
        q = json.load(open(p, encoding="utf-8"))
        tach = lambda x: [v.strip() for v in x.split(",") if v.strip()][:4]
        return cau_hoi(q, tach(q["shouldDo"]), tach(q["shouldAvoid"]))
    except Exception:
        return None


def cau_hoi(d, do, avoid, bo=None):
    """Câu hỏi mở đầu theo dữ liệu ngày. Rằm, mùng Một, ngày lễ âm lịch: hỏi theo dịp đó.
    Ngày tốt (hoàng đạo, không Tam Nương): hỏi việc HỢP đầu tiên (câu trả lời là "có").
    Ngày còn lại: hỏi việc nên TRÁNH đầu tiên. Không có việc nào hỏi được thì giữ câu tìm kiếm cũ."""
    l = d["lunar"]
    if not l.get("leap") and (l["day"] in (1, 15) or (l["day"], l["month"]) in LE_AM):
        dip = {(23, 12): "cúng ông Táo"}.get((l["day"], l["month"])) or (ngay_le(d) or [""])[0]  # tên dài thì gọi gọn
        if dip and len(dip) <= 26:
            return f"{dip[:1].upper() + dip[1:]}: nên làm gì?"
    # Số liệu YouTube 18–29/12/2026: câu hỏi chung "Hôm nay Thứ Sáu nên làm gì, kiêng gì?" 2,3 N, "Hôm nay hợp làm việc gì?" 4,7 N;
    # câu hỏi một việc hẹp ("cưới có sao không?" 63, "dọn nhà được không?" ~60) người không định làm việc đó lướt qua.
    # Nên câu mở luôn hỏi chung; tên thứ đổi theo ngày để hai ngày liền nhau không trùng câu.
    # 30/12/2026 chủ dự án muốn câu mở đa dạng: vẫn hỏi CHUNG, đổi cách hỏi theo ngày (xoay vòng, hai ngày liền không trùng).
    s = d["solar"]
    mau = [f"Hôm nay {d['weekday']} nên làm gì, kiêng gì?",
           f"Hôm nay {d['weekday']} tốt hay xấu?",
           f"{d['weekday']} {s['day']}/{s['month']}, làm gì thì thuận?",
           f"Hôm nay {d['weekday']}, việc gì nên làm, việc gì nên tránh?",
           f"Xem nhanh lịch {d['weekday']}: nên gì, kiêng gì?"]
    import datetime as _dt
    return mau[_dt.date(s["year"], s["month"], s["day"]).toordinal() % len(mau)]


# Số liệu YouTube 23/12/2026: video lịch ≤45 s được xem 94%, dài hơn ~70%; người xem bỏ nhiều nhất ở 12 s đầu
# (câu mở cũ ~43 âm tiết). Giọng đọc ~3,3 âm tiết/giây → câu mở ≤16 âm tiết (<5 s), cả video ≤140 âm tiết (~43 s).
NGAN_SACH = 140


def am_tiet(ln):
    return len(ln["tts"].split())


def tra_loi(d, hoi, do, avoid):
    """Trả lời ngay câu hỏi mở đầu, thật ngắn."""
    tot = d["hoangDao"] and not d.get("tamNuong") and not d.get("nguyetKy")
    xau = "ngày hắc đạo" if not d["hoangDao"] else "trùng Tam Nương" if d.get("tamNuong") else "ngày Nguyệt Kỵ" if d.get("nguyetKy") else ""
    if hoi.startswith("Hôm nay có nên "):
        viec = hoi[len("Hôm nay có nên "):].rstrip("?")
        hop = [HOI_VIEC.get(v) for v in de_hieu(do, 2)]
        if tot and viec in hop:
            return "Có, ngày hoàng đạo, ngày tốt."
        return f"Không nên, {xau or 'lịch khuyên tránh'}."
    nen, tranh = de_hieu(do, 1), de_hieu(avoid, 1)
    dau = ""
    if "tốt hay xấu" in hoi:  # câu hỏi tốt/xấu: nói ngày trước rồi mới nói việc
        dau = ("Ngày hoàng đạo" if d["hoangDao"] else "Ngày hắc đạo") + (", trùng Tam Nương" if d.get("tamNuong") else "") + ": "
    if nen and tranh:  # trả lời đúng câu hỏi chung: một việc nên, một việc kiêng
        c = f"nên {HOI_VIEC.get(nen[0], nen[0])}, tránh {HOI_VIEC.get(tranh[0], tranh[0])}."
        return dau + c if dau else c[:1].upper() + c[1:]
    return "Ngày hoàng đạo, ngày tốt." if tot else f"{xau[:1].upper() + xau[1:]}, việc lớn nên thận trọng."


def _gio12(h):
    return 12 if h % 12 == 0 else h % 12


def _buoi(h):
    return "đêm" if h < 3 or h >= 23 else "sáng" if h < 11 else "trưa" if h < 13 else "chiều" if h < 18 else "tối"


def khung_gio(index, den=None):
    """Giờ con giáp → giờ đồng hồ đọc được: Mão → '5 đến 7 giờ sáng', Ngọ → '11 giờ trưa đến 1 giờ chiều'.
    den: giờ con giáp cuối khi gộp các giờ liền nhau (Thìn + Tỵ → '7 đến 11 giờ trưa')."""
    a = (index * 2 - 1) % 24
    b = ((index if den is None else den) * 2 + 1) % 24
    if _buoi(a) == _buoi(b):
        return f"{_gio12(a)} đến {_gio12(b)} giờ {_buoi(a)}"
    return f"{_gio12(a)} giờ {_buoi(a)} đến {_gio12(b)} giờ {_buoi(b)}"


def gio_ngan(d):
    """Giờ đẹp đọc bằng giờ đồng hồ (người xem không nhớ giờ Dần, giờ Mão là mấy giờ – góp ý 29/12/2026):
    đọc tối đa 2 giờ ban ngày (Mão → Dậu), đủ 6 giờ đã hiện trên thẻ."""
    hs = d["goodHours"]
    ngay = [h for h in hs if 3 <= h["index"] <= 9] or hs
    if not ngay:
        return ""
    ix = [h["index"] for h in ngay[:2]]
    if len(ix) == 2 and ix[1] == ix[0] + 1:  # hai giờ liền nhau đọc gộp một khung
        return f"Giờ đẹp: {khung_gio(ix[0], ix[1])}."
    return "Giờ đẹp: " + " và ".join(khung_gio(i) for i in ix) + "."


def R_viec(sub):
    """Các việc trong câu nên làm / nên tránh (cùng cách tách với render.viec_trong_loi)."""
    t = re.sub(r"^(nên làm|nên tránh|hôm nay hợp|hôm nay nên|hợp với|hợp|nên|tránh|kiêng|không nên)\s*:?\s*", "", (sub or "").strip(), flags=re.I).rstrip(" .!")
    ds = [x.strip() for x in re.split(r",|\s+và\s+", t) if x.strip()]
    return ds if 1 <= len(ds) <= 4 and all(len(x) <= 28 for x in ds) else None


def doc_gio_dong_ho(sub):
    """Câu giờ tốt viết sẵn đã nói giờ đồng hồ chưa (vd 'giờ Mão, năm đến bảy giờ sáng')."""
    return bool(re.search(r"\d|giờ (sáng|trưa|chiều|tối)", sub or ""))


VIEC_GAP = r"trọng đại|việc lớn|cưới|hỏi vợ|gả|khai trương|mở hàng|động thổ|chuyển nhà|dời nhà|nhập trạch|xuất hành|đi xa|ký kết|nhậm chức|nhận chức"


# Việc không gợi ý "chờ ngày khác" (nhạy cảm hoặc không ai muốn chờ để làm).
KHONG_GOI_Y = ("táng", "tang", "kiện", "tố tụng", "tranh chấp", "phá", "mạo hiểm", "việc lớn") + SUC_KHOE


def ngay_thay(d):
    """Nói tránh việc gì thì chỉ luôn ngày gần nhất hợp làm việc đó (góp ý 29/12/2026: 'không mở hàng hôm nay
    thì ngày nào?'). Đọc dữ liệu 14 ngày tới do build.py ghi (biến NGAY_TOI). Không tìm được thì trả None."""
    p = os.environ.get("NGAY_TOI")
    if not p or not os.path.exists(p):
        return None
    try:
        toi = json.load(open(p, encoding="utf-8"))
    except Exception:
        return None
    tach = lambda x: [v.strip() for v in (x or "").split(",") if v.strip()]
    for v in tach(d.get("shouldAvoid"))[:4]:
        if any(k in v.lower() for k in KHONG_GOI_Y):
            continue
        for q in toi:
            if v in tach(q.get("shouldDo")):
                s = q["solar"]
                wd = q["weekday"] if q["weekday"].startswith("Chủ") else q["weekday"].lower()
                return f"Muốn {lower_first(v)}, chờ {wd} {s['day']}/{s['month']}."
    return None


def loc_suc_khoe(ln):
    """Bỏ việc về sức khỏe khỏi câu nên làm / nên tránh: 'Tránh kiện tụng, nhậm chức, chữa bệnh.' → 'Tránh kiện tụng, nhậm chức.'
    Câu chỉ còn tiền tố thì bỏ cả câu (trả None)."""
    m = re.match(r"^(nên làm|nên tránh|hôm nay hợp|hôm nay nên|hợp với|hợp|nên|tránh|kiêng|không nên)\s*:?\s*", ln["sub"], re.I)
    dau = m.group(0) if m else ""
    ds = [x.strip() for x in re.split(r",|\s+và\s+", ln["sub"][len(dau):].rstrip(" .!")) if x.strip()]
    ds = [x for x in ds if not any(k in x.lower() for k in SUC_KHOE)]
    if not ds:
        return None
    sub = dau + (", ".join(ds[:-1]) + " và " + ds[-1] if len(ds) > 2 and " và " in ln["sub"] else ", ".join(ds)) + "."
    return dict(ln, sub=sub, tts=say(sub))


def lich_truoc(d, title, lines, n_img, do, avoid):
    """Video lịch hằng ngày: phần thực dụng lên trước, chuyện kể sau.
    Thứ tự: câu mở (ngày, tốt/xấu, hợp gì, tránh gì) → nên làm → nên tránh → giờ tốt → tuổi xung → hướng → chuyện → kết.
    Ảnh giữ đúng nội dung đã vẽ: ảnh 1 (mở đầu) cho câu mở và câu mở đầu cũ, ảnh cuối (phần lịch) cho các thẻ lịch và câu kết,
    ảnh 2.. cho từng câu chuyện."""
    the = {k: [] for k in ("do", "avoid", "hours", "xung", "dir")}
    chuyen, ket = [], []
    for ln in lines:
        sc = ln["scene"]
        if sc == "title":  # câu mở đầu cũ thành câu chuyện đầu tiên
            chuyen.append({"scene": "story", "sub": ln["sub"], "tts": ln["tts"], "imgi": 0})
        elif sc in ("story", "nay"):
            chuyen.append(dict(ln, scene="story", nay=sc == "nay", imgi=len([c for c in chuyen if c["imgi"]]) + 1))
        elif sc in the:
            the[sc].append(ln)
        else:
            ket.append(ln)
    last = max(n_img - 1, 0)
    # Cách chia ảnh mới (từ 8/12/2026, khi ngày có đủ ảnh – xem ve_anh.kich_ban): mỗi thẻ lịch một ảnh riêng, câu mở có ảnh bìa riêng.
    # [mở đầu] [chuyện…] [phần lịch/kết] [nên làm] [nên tránh] [giờ tốt] [tuổi xung] [hướng] [ảnh bìa]
    cards = [k for k in ("do", "avoid", "hours", "xung", "dir") if the[k]]
    n_ch = len(chuyen)
    moi = n_img >= n_ch + 1 + len(cards) + 1
    kmoi = d["iso"] in KHUON_MOI
    dir_nho = False
    if kmoi and not moi and "dir" in cards and n_img >= n_ch + len(cards) + 1:  # ngày chưa vẽ ảnh hướng: thẻ hướng dùng ảnh tuổi xung
        cards.remove("dir")
        moi, dir_nho = True, True
    k_ket = n_ch if moi else last
    k_bia = n_ch + 1 + len(cards) if moi else 0
    the_img = {k: (n_ch + 1 + i if moi else last) for i, k in enumerate(cards)}
    if dir_nho:
        the_img["dir"] = the_img.get("xung", last)
    if d["iso"] in HOI_RIENG:
        hoi, tl = HOI_RIENG[d["iso"]]
        # Ngày Tam Nương / Nguyệt Kỵ / hắc đạo mà câu trả lời chỉ nói "Được" thì phần chuyện sau sẽ đá câu mở
        # (góp ý 29/12/2026: "vừa bảo nhập hàng, vừa bảo ngại việc lớn"). Nói luôn giới hạn ngay câu trả lời.
        xau = d.get("tamNuong") or d.get("nguyetKy") or not d["hoangDao"]
        if xau and re.match(r"(được|có|nên)\b", tl, re.I) and not re.search(r"việc lớn|dời|để hôm|ngày khác|nhưng", tl, re.I):
            tl = tl.rstrip(" .!") + ", việc lớn nên dời."
    else:
        hoi = cau_hoi(d, do, avoid, hoi_hom_qua())
        tl = tra_loi(d, hoi, do, avoid)
    s = d["solar"]
    # Chữ lớn khung đầu (TikTok hay lấy làm ảnh bìa): câu hỏi thẳng vào việc người xem định làm, đọc lên rồi trả lời NGAY.
    out = [{"scene": "title", "title": hoi, "sub": f"{d['weekday']}, {s['day']}/{s['month']}. {tl}", "tts": say(hoi + " " + tl), "imgi": k_bia}]
    le = ngay_le(d)
    if le:  # tên dịp lễ (chỉ nêu tên), câu riêng sau câu mở
        c = f"Hôm nay là {join_vi(le)}."
        out.append({"scene": "story", "sub": c, "tts": say(c), "imgi": k_bia})
    nay = []
    if kmoi:  # câu "hôm nay thế nào" tách khỏi chuyện kể, đọc ngay sau câu mở
        nay = [c for c in chuyen if c.get("nay") and not c["sub"].startswith("~")]
        chuyen = [c for c in chuyen if not c.get("nay")]
    if not the["dir"] and d.get("hyThan") and d.get("taiThan"):  # 30/12/2026: đọc cả hướng xuất hành (trước chỉ ghi mô tả)
        c = (f"Xuất hành hướng {d['hyThan']} gặp cả Hỷ Thần lẫn Tài Thần." if d["hyThan"] == d["taiThan"]
             else f"Xuất hành hướng {d['hyThan']} gặp Hỷ Thần, hướng {d['taiThan']} gặp Tài Thần.")
        the["dir"].append({"scene": "dir", "sub": c, "tts": say(c), "_anh": the_img.get("xung", last)})
    if kmoi:  # 31/12/2026 chủ dự án chọn thứ tự Codex: mở → hôm nay thế nào → nên làm → nên tránh → tuổi xung → giờ → hướng → chuyện → kết
        out += nay
    for k in (("do", "avoid", "xung", "hours", "dir") if kmoi else ("do", "avoid", "hours", "xung", "dir")):
        for ln in the[k]:
            if k == "avoid" and any(x in ln["sub"].lower() for x in SUC_KHOE):
                ln = loc_suc_khoe(ln)
                if not ln:
                    continue
            if k == "hours" and not kmoi and gio_ngan(d) and not doc_gio_dong_ho(ln["sub"]):
                ln = dict(ln, sub=gio_ngan(d), tts=say(gio_ngan(d)))
            out.append(dict(ln, imgi=ln.pop("_anh", None) if "_anh" in ln else the_img.get(k, last)))
        if k == "avoid" and the[k]:
            c = ngay_thay(d)
            if c:  # câu riêng trên ảnh của thẻ nên tránh (không đổi danh sách trên thẻ)
                out.append({"scene": "story", "sub": c, "tts": say(c), "imgi": the_img.get(k, last), "them": True})
            # Việc hệ trọng (cưới xin, khai trương…) không dời được thì chọn giờ đẹp trong ngày (chủ dự án 30/12/2026);
            # câu giờ đẹp đọc ngay sau.
            if not kmoi and the["hours"] and re.search(VIEC_GAP, " ".join(x["sub"] for x in the[k]), re.I):
                c = "Việc gấp không dời được thì làm vào giờ đẹp trong ngày."
                out.append({"scene": "story", "sub": c, "tts": say(c), "imgi": the_img.get(k, last), "them": True})
    # Câu kết: lời riêng của ngày (nếu có), rồi một lý do để theo dõi. Bỏ câu mời vào web cuối video
    # (góp ý 29/12/2026: nghe như quảng cáo; linhco.vn vẫn ở băng đáy và mô tả).
    moi = "Nhớ đăng ký kênh để xem lịch mỗi ngày nhé!"
    # Bỏ câu hỏi bình luận (góp ý 29/12/2026: "Nhà bạn sắm gì cho Tết?" không liên quan lịch, kéo dài cảnh cuối).
    hoi_bl = re.compile(r"\?|bình luận|kể (cho )?mình|gắn tên|viết vào", re.I)
    ket = [dict(ln, imgi=k_ket) for ln in ket if not hoi_bl.search(ln["sub"])][:1]
    if not any(re.search(r"đăng ký", x["sub"], re.I) for x in ket):
        ket.append({"scene": "cta", "sub": moi, "tts": say(moi), "imgi": k_ket})
    # Câu chuyện nhắc lại ≥2 việc đã đọc ở thẻ nên làm / nên tránh thì bỏ (góp ý 29/12/2026: nói lặp làm người xem chán).
    # Mỗi câu giữ ảnh riêng (imgi) nên bỏ câu không làm lệch ảnh các câu khác.
    da_doc = [v.lower() for k in ("do", "avoid") for ln in the[k] for v in (R_viec(ln["sub"]) or [])]
    # Dòng bắt đầu bằng "~" chỉ giữ chỗ ảnh đã vẽ (ảnh xếp theo vị trí: bỏ hẳn dòng sẽ lệch ảnh bìa, ảnh thẻ), không đọc.
    chuyen = [c for c in chuyen if not c["sub"].startswith("~")]
    chuyen = [c for c in chuyen if sum(v in c["sub"].lower() for v in da_doc) < 2] or chuyen[:1]
    # Chuyện kể: đọc đủ (30/12/2026 chủ dự án: độ dài không bắt buộc, kịch bản hay thì người ta xem hết;
    # muốn ngắn thì viết kịch bản ngắn, không để code cắt).
    out.extend(chuyen)
    return out + ket


def build_template(d: dict) -> dict:
    s, l = d["solar"], d["lunar"]
    seed = s["year"] * 400 + s["month"] * 31 + s["day"]
    date_sub = f"{d['weekday']}, {s['day']}/{s['month']}/{s['year']}"
    date_say = f"{d['weekday']}, ngày {s['day']} tháng {s['month']}"
    lunar_say = f"ngày {l['day']} {lunar_month(l['month'], l['leap'])} âm lịch"
    hours = [h["chi"] for h in d["goodHours"]]
    do = [x.strip() for x in d["shouldDo"].split(",") if x.strip()][:4]
    avoid = [x.strip() for x in d["shouldAvoid"].split(",") if x.strip()][:4]

    # Điểm nhấn mở đầu, ưu tiên theo mức quan trọng với người xem.
    if l["day"] == 15:
        hook = f"Hôm nay là Rằm {lunar_month(l['month'], l['leap'])}. Đã chuẩn bị gì chưa?"
    elif l["day"] == 1:
        hook = f"Hôm nay là mùng Một {lunar_month(l['month'], l['leap'])}. Xem ngay giờ tốt!"
    elif d.get("tamNuong"):
        hook = "Hôm nay trùng ngày Tam Nương. Việc lớn nên cân nhắc!"
    elif d.get("nguyetKy"):
        hook = "Hôm nay là ngày Nguyệt Kỵ. Cần lưu ý điều gì?"
    elif d.get("solarTermStart"):
        hook = f"Hôm nay bắt đầu tiết {d['solarTerm']}. Ngày này tốt hay xấu?"
    elif d["hoangDao"]:
        hook = pick([f"Hôm nay là ngày hoàng đạo. Làm gì cho thuận?",
                     f"Hôm nay {d['weekday']} có gì tốt? Xem nhanh 30 giây!",
                     f"Hôm nay hợp làm việc gì? Cùng xem nhé!"], seed)
    else:
        hook = pick([f"Hôm nay là ngày hắc đạo. Cần tránh việc gì?",
                     f"Hôm nay {d['weekday']} nên làm gì, kiêng gì?",
                     f"Hôm nay có nên làm việc lớn không? Xem ngay!"], seed)

    lines = [
        {"scene": "hook", "sub": hook},
        {"scene": "date",
         "sub": f"{date_sub}, tức {lunar_say}." + (f" Hôm nay là {join_vi(ngay_le(d))}." if ngay_le(d) else "") + f" Ngày {d['dayCanChi']}, tháng {d['monthCanChi']}, năm {d['yearCanChi']}.",
         "tts": f"{date_say}, tức {lunar_say}." + (f" Hôm nay là {join_vi(ngay_le(d))}." if ngay_le(d) else "") + f" Ngày {d['dayCanChi']}, tháng {d['monthCanChi']}, năm {d['yearCanChi']}."},
        {"scene": "god",
         "sub": (f"Ngày hoàng đạo {d['dayGod']}, trực {d['truc']}." if d["hoangDao"]
                 else f"Ngày hắc đạo {d['dayGod']}, trực {d['truc']}.")
                + (" Trùng ngày Tam Nương." if d.get("tamNuong") else "")
                + (" Ngày Nguyệt Kỵ." if d.get("nguyetKy") else "")},
        {"scene": "hours", "sub": f"Giờ hoàng đạo: {join_vi(hours)}."},
    ]
    if do:
        lines.append({"scene": "do", "sub": f"Nên làm: {lower_first(join_vi(do))}."})
    if avoid:
        lines.append({"scene": "avoid", "sub": f"Nên tránh: {lower_first(join_vi(avoid))}."})
    lines.append({"scene": "dir", "sub": f"Xuất hành hướng {d['hyThan']} gặp Hỷ Thần, hướng {d['taiThan']} gặp Tài Thần."})
    lines.append({"scene": "cta", "sub": "Bạn tuổi gì? Bình luận nhé. Xem ngày hợp tuổi bạn tại linhco.vn."})
    for ln in lines:
        ln["tts"] = say(ln.get("tts") or ln["sub"])
    return {"day": d, "lines": lines, "images": images_for(d["iso"]),
            "caption": caption(d, hook, hours, do, avoid)}


def caption(d, hook, hours, do, avoid):
    s, l = d["solar"], d["lunar"]
    return "\n".join([x for x in [
        f"{hook} 🙏",
        f"🎉 Hôm nay: {join_vi(ngay_le(d))}" if ngay_le(d) else None,
        f"📅 {d['weekday']} {s['day']}/{s['month']}/{s['year']} – âm lịch {l['day']}/{l['month']}{' nhuận' if l['leap'] else ''}, ngày {d['dayCanChi']}",
        f"⏰ Giờ hoàng đạo: {', '.join(hours)}",
        f"✅ Nên: {', '.join(do).lower()}" if do else "",
        f"⛔ Tránh: {', '.join(avoid).lower()}" if avoid else "",
        "💬 Bạn tuổi gì? Để lại bình luận nhé!",
        "👉 Xem ngày hợp tuổi bạn tại linhco.vn",
        "Nội dung tham khảo theo quan niệm dân gian.",
        "",
        "#lichamhomnay #homnaynenlamgi #lichvannien #ngaytot #giohoangdao #xemngaytot #tamlinh #linhco",
    ] if x is not None]).replace("\n\n\n", "\n\n")


TOPIC_LABEL = {"mở đầu": "title", "chuyện": "story", "kết": "cta"}
TOPIC_TAGS = {
    "Giải mộng": "#giaimong #giacmo #tamlinh #dangian",
    "12 con giáp": "#12congiap #tuvi #congiap #tet2027",
    "Giải mã lịch": "#licham #lichvannien #vanhoaviet #tet",
    "Chuyện xưa": "#lichsuvietnam #hanoi #chuyenxua #vanhoaviet",
    "Tết Đinh Mùi 2027": "#tet2027 #tetdinhmui #licham #vanhoaviet",
    "Xem ngày": "#xemngay #ngaytot #licham #phongtuc",
    "Văn khấn": "#vankhan #tamlinh #phongtuc #vanhoaviet",
    "Phong thủy": "#phongthuy #huongnha #battrach #nhadep",
    "Số đẹp": "#sodep #kinhdich #sodienthoai #phongthuy",
}


def build_topic(tid):
    """Video chủ đề: đọc topics/*.txt, khối '### VIDEO: <tid>'."""
    for f in sorted(glob.glob(os.path.join(HERE, "topics", "*.txt"))):
        txt = open(f, encoding="utf-8").read()
        for block in re.split(r"^### VIDEO: ", txt, flags=re.M)[1:]:
            if block.split("\n", 1)[0].strip() != tid:
                continue
            title = re.search(r"^TIÊU ĐỀ: (.*)$", block, re.M)[1].strip()
            group = re.search(r"^NHÓM: (.*)$", block, re.M)[1].strip()
            lines = []
            for a, b in re.findall(r"^CẢNH \[([^\]]+)\]: (.*)$", block, re.M):
                ln = {"scene": TOPIC_LABEL[a.strip()], "sub": b.strip(), "tts": say(b.strip())}
                if ln["scene"] == "title":
                    ln["title"] = title
                lines.append(ln)
            imgs = sorted(glob.glob(os.path.join(HERE, "assets", "topics", tid, "*.jpg")))
            cap = "\n".join([f"{title} 🤔", "", lines[0]["sub"], "",
                              "👉 Xem lịch âm, giờ tốt, giải mộng tại linhco.vn", "",
                              TOPIC_TAGS.get(group, "#vanhoaviet") + " #linhco"])
            # Dòng "LINK: đường dẫn | lời dẫn" (tùy chọn): trang đích riêng của video, đè lên trang theo nhóm.
            lk = re.search(r"^LINK: (https://linhco\.vn/\S*)\s*\|\s*(.+)$", block, re.M)
            return {"day": {"iso": f"chu-de-{tid}", "topic": tid, "group": group,
                            **({"link": (lk[1], lk[2].strip())} if lk else {})},
                    "lines": lines, "images": imgs, "title": title, "caption": cap}
    sys.exit(f"Không tìm thấy video chủ đề {tid}")


HOUR_TEXT = {}

# Trang đích cho link đầu mô tả (kéo người xem video về đúng trang liên quan trên linhco.vn).
LINK_NHOM = {"Giải mộng": ("https://linhco.vn/giai-mong/", "Tra giấc mơ của bạn"),
             "12 con giáp": ("https://linhco.vn/tu-vi/2027/", "Xem tử vi 2027 tuổi của bạn"),
             "Giải mã lịch": ("https://linhco.vn/lich/", "Xem lịch âm, ngày tốt cả tháng"),
             "Tết Đinh Mùi 2027": ("https://linhco.vn/tet-2027/", "Lịch Tết, giờ tốt, tuổi xông đất 2027"),
             "Xem ngày": ("https://linhco.vn/lich/chon-ngay/", "Chọn ngày tốt theo việc và tuổi"),
             "Văn khấn": ("https://linhco.vn/van-khan/", "Văn khấn đầy đủ các dịp"),
             "Phong thủy": ("https://linhco.vn/phong-thuy/huong-hop-tuoi/", "Xem hướng hợp tuổi"),
             "Số đẹp": ("https://linhco.vn/xem-tuoi/so-dep/", "Chấm điểm số điện thoại, biển số")}


def link_dich(res):
    """(đường dẫn, lời dẫn) cho dòng link đầu mô tả YouTube."""
    d = res["day"]
    if d.get("topic"):
        return d.get("link") or LINK_NHOM.get(d["group"], ("https://linhco.vn/", "Lịch âm, tử vi, giải mộng"))
    if d.get("le"):
        return ("https://linhco.vn/", "Lịch âm, giờ hoàng đạo mỗi ngày")
    s = d["solar"]
    return (f"https://linhco.vn/lich/{s['year']}/{s['month']:02d}/{s['day']:02d}/", "Giờ tốt, việc nên làm, hợp tuổi bạn hôm nay")


def youtube(res):
    """Tiêu đề, mô tả, thẻ riêng cho YouTube Shorts (người xem YouTube hay TÌM theo ngày)."""
    d = res["day"]
    first = res["lines"][0]["sub"]
    if d.get("le"):  # video lễ: tiêu đề, mô tả theo sự kiện, không kèm phần lịch
        s = d["solar"]
        title = f"{res['title']} | {s['day']:02d}/{s['month']:02d}/{s['year']} #shorts"
        desc = "\n".join([first, "", f"📅 {d['weekday']}, ngày {s['day']}/{s['month']}/{s['year']}", "",
                          "🔎 Lịch âm, giờ hoàng đạo mỗi ngày: https://linhco.vn",
                          "🔔 Đăng ký kênh để xem thêm những câu chuyện về ngày lễ, lịch sử Việt Nam.", "",
                          "Hình ảnh minh họa và giọng đọc do AI tạo; ảnh có nhãn 'Ảnh tư liệu' là ảnh thật.", "",
                          "#lichsuvietnam #ngayle #shorts"])
        tags = [res["title"].lower(), f"ngày {s['day']}/{s['month']}", "lịch sử việt nam", "ngày lễ", "linhco.vn"]
        return {"title": title[:100], "desc": desc[:4900], "tags": ", ".join(tags)}
    if d.get("topic"):
        title = f"{res['title']} | linhco.vn #shorts"
        tags_h = TOPIC_TAGS.get(d["group"], "#vanhoaviet").split()[:2]
        desc = "\n".join([
            first, "",
            f"Chủ đề: {d['group']} – kênh linhco.vn kể chuyện lịch âm và văn hóa Việt.",
            "",
            "🔎 Tra lịch âm, giờ hoàng đạo, giải mộng, văn khấn: https://linhco.vn",
            "🔔 Đăng ký kênh để xem lịch âm mỗi ngày và các câu chuyện văn hóa Việt.",
            "",
            "Nội dung tham khảo theo quan niệm dân gian. Hình ảnh minh họa và giọng đọc do AI tạo.",
            "",
            " ".join(tags_h + ["#shorts"]),
        ])
        tags = ["linhco.vn", d["group"].lower(), "văn hóa việt", "lịch âm", res["title"].lower()]
    else:
        s, l = d["solar"], d["lunar"]
        # Đuôi tiêu đề là câu hỏi thực dụng (video lịch xem nhiều nhất 12/2026: "Hôm nay hợp làm việc gì?",
        # "Thứ Sáu nên làm gì, kiêng gì?"); tên chuyện kể kiểu "Giáng sinh và chữ Thu" kéo view xuống.
        story = res.get("hoi") or res.get("title") or first
        title = f"Lịch Âm {s['day']:02d}/{s['month']:02d}/{s['year']} – {l['day']}/{l['month']} Âm Lịch, Giờ Hoàng Đạo | {story}"
        if len(title) > 92:
            title = f"Lịch Âm {s['day']:02d}/{s['month']:02d}/{s['year']} – {l['day']}/{l['month']} Âm, Giờ Hoàng Đạo"
        title += " #shorts"
        hours = ", ".join(f"{h['chi']} ({h['range']})" for h in d["goodHours"])
        chi = d["dayCanChi"].split()[-1]
        CHI = "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split()
        xung = CHI[(CHI.index(chi) + 6) % 12]
        flags = [x for x, k in (("Tam Nương", "tamNuong"), ("Nguyệt Kỵ", "nguyetKy")) if d.get(k)]
        desc = "\n".join([x for x in [
            first, "",
            f"📅 {d['weekday']}, ngày {s['day']}/{s['month']}/{s['year']} dương lịch",
            f"🌙 Âm lịch: ngày {l['day']}/{l['month']}{' nhuận' if l['leap'] else ''} năm {d['yearCanChi']} – ngày {d['dayCanChi']}, tháng {d['monthCanChi']}",
            f"⭐ {'Hoàng đạo' if d['hoangDao'] else 'Hắc đạo'} {d['dayGod']} · Trực {d['truc']} · Tiết {d['solarTerm']}"
            + (f" · {', '.join(flags)}" if flags else ""),
            f"⏰ Giờ hoàng đạo: {hours}",
            f"✅ Nên: {d['shouldDo']}" if d.get("shouldDo") else "",
            f"⛔ Tránh: {d['shouldAvoid']}" if d.get("shouldAvoid") else "",
            f"⚠️ Tuổi xung: {xung}",
            f"🧭 Hỷ Thần: {d['hyThan']} · Tài Thần: {d['taiThan']}",
            "",
            "💬 Bạn tuổi gì? Để lại bình luận nhé!",
            "🔎 Xem lịch âm, giờ hoàng đạo mỗi ngày: https://linhco.vn",
            "🔔 Đăng ký kênh để nhận lịch âm mỗi sáng.",
            "",
            "Nội dung tham khảo theo quan niệm dân gian. Giọng đọc và hình ảnh do AI tạo.",
            "",
            "#lichamhomnay #giohoangdao #shorts",
        ] if x != "" or True]).replace("\n\n\n", "\n\n")
        tags = ["lịch âm hôm nay", f"lịch âm {s['day']}/{s['month']}/{s['year']}", f"lịch âm {s['day']} tháng {s['month']}",
                "giờ hoàng đạo", "ngày tốt xấu", "lịch vạn niên", "xem ngày tốt", f"âm lịch {l['day']}/{l['month']}", "linhco.vn"]
    return {"title": title[:100], "desc": desc[:4900], "tags": ", ".join(tags)}


if __name__ == "__main__":
    if sys.argv[1] == "--topic":
        res = build_topic(sys.argv[2])
    else:
        res = build(json.load(open(sys.argv[1], encoding="utf-8")), le="--le" in sys.argv, tt="--tt" in sys.argv)
        if res is None:
            sys.exit(3)  # không có kịch bản video lễ / bản TikTok riêng cho ngày này
    res["youtube"] = youtube(res)
    res["youtube"]["link"], res["youtube"]["link_chu"] = link_dich(res)
    json.dump(res, sys.stdout, ensure_ascii=False, indent=1)
