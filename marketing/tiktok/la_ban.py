"""Mặt la bàn phong thủy, chép đúng bản của web Linh Cơ (web/src/lib/compass.ts) để video dùng cùng một hình.

Từ ngoài vào: viền sơn mài, vòng độ, vòng 24 sơn, vòng 8 hướng, vòng 8 quẻ Hậu Thiên, Thái cực ở tâm.
0° = Bắc ở trên, tăng theo chiều kim đồng hồ. Toạ độ trong hộp 400×400.
"""
import math

SON = ["Tý", "Quý", "Sửu", "Cấn", "Dần", "Giáp", "Mão", "Ất", "Thìn", "Tốn", "Tỵ", "Bính", "Ngọ", "Đinh", "Mùi", "Khôn",
       "Thân", "Canh", "Dậu", "Tân", "Tuất", "Càn", "Hợi", "Nhâm"]
DIRS = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"]
QUAI = [("Khảm", (0, 1, 0)), ("Cấn", (0, 0, 1)), ("Chấn", (1, 0, 0)), ("Tốn", (0, 1, 1)),
        ("Ly", (1, 0, 1)), ("Khôn", (0, 0, 0)), ("Đoài", (1, 1, 0)), ("Càn", (1, 1, 1))]
C = 200

CSS = """text{font-family:'Be Vietnam Pro',sans-serif;text-anchor:middle;dominant-baseline:central}
.cp-bezel{fill:#6e1717;stroke:#c9a13b;stroke-width:3}.cp-gold-line{fill:none;stroke:#e2c06a;stroke-width:1;opacity:.7}
.cp-tick{stroke:#e9cf86;stroke-width:1}.cp-deg{font-size:8.5px;fill:#f1dca0}
.cp-son{fill:#f8eed8;stroke:#c9a13b;stroke-width:.6}.cp-son.alt{fill:#efdfba}.cp-son-t{font-size:11.5px;fill:#5a2a12;font-weight:600}
.cp-sec{fill:#fbf5e8;stroke:#c9a13b;stroke-width:.8}.cp-sec.g{fill:#d5ebd3}.cp-sec.b{fill:#f6dcc4}.cp-sep{stroke:#c9a13b;stroke-width:1.2}
.cp-dir{font-size:12.5px;font-weight:700;fill:#3b2a22}.cp-dir.n{fill:#a3161a}.cp-star{font-size:10px;font-weight:700}
.cp-star.g{fill:#2e6b37}.cp-star.b{fill:#9a4a1c}.cp-quai-bg{fill:#7e1d1d;stroke:#c9a13b;stroke-width:2}.cp-hao{fill:#e9c766}
.cp-quai-t{font-size:9px;fill:#f1dca0}.cp-gold-ring{fill:#c9a13b}.cp-yin{fill:#2b1a14}.cp-yang{fill:#f8eed8}.cp-north{fill:#c62828;stroke:#fff8e8;stroke-width:1}"""


def _f(n):
    return round(n * 100) / 100


def pt(deg, r):
    a = math.radians(deg - 90)
    return _f(C + r * math.cos(a)), _f(C + r * math.sin(a))


def _ring(a0, a1, r0, r1):
    x0, y0 = pt(a0, r1)
    x1, y1 = pt(a1, r1)
    x2, y2 = pt(a1, r0)
    x3, y3 = pt(a0, r0)
    big = 1 if a1 - a0 > 180 else 0
    return f"M{x0} {y0}A{r1} {r1} 0 {big} 1 {x1} {y1}L{x2} {y2}A{r0} {r0} 0 {big} 0 {x3} {y3}Z"


def _txt(deg, r, s, cls):
    x, y = pt(deg, r)
    d = deg % 360
    rot = deg + 180 if 90 < d < 270 else deg
    return f'<text x="{x}" y="{y}" class="{cls}" transform="rotate({_f(rot)} {x} {y})">{s}</text>'


def face(dirs=None):
    """dirs: {tên hướng: (chữ sao, tốt?)} để tô màu ô hướng, giống compassFace() của web."""
    by = dirs or {}
    o = [f'<circle cx="{C}" cy="{C}" r="198" class="cp-bezel"/>', f'<circle cx="{C}" cy="{C}" r="186" class="cp-gold-line"/>']
    for i in range(72):
        deg, long_, mid = i * 5, i % 6 == 0, i % 3 == 0
        x0, y0 = pt(deg, 185)
        x1, y1 = pt(deg, 176 if long_ else 179 if mid else 181)
        o.append(f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" class="cp-tick"/>')
    for deg in range(0, 360, 30):
        o.append(_txt(deg, 191, str(deg), "cp-deg"))
    for i, s in enumerate(SON):
        a = i * 15
        o.append(f'<path d="{_ring(a - 7.5, a + 7.5, 146, 174)}" class="cp-son{" alt" if ((i + 1) // 2) % 2 else ""}"/>')
        o.append(_txt(a, 160, s, "cp-son-t"))
    for i, name in enumerate(DIRS):
        a, d = i * 45, by.get(name)
        o.append(f'<path d="{_ring(a - 22.5, a + 22.5, 98, 146)}" class="cp-sec{(" g" if d[1] else " b") if d else ""}"/>')
        o.append(_txt(a, 129 if d else 122, name, f'cp-dir{" n" if i == 0 else ""}'))
        if d:
            o.append(_txt(a, 111, d[0], f'cp-star {"g" if d[1] else "b"}'))
    for i in range(8):
        x0, y0 = pt(i * 45 + 22.5, 98)
        x1, y1 = pt(i * 45 + 22.5, 146)
        o.append(f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" class="cp-sep"/>')
    o.append(f'<circle cx="{C}" cy="{C}" r="98" class="cp-quai-bg"/>')
    for i, (ten, hao) in enumerate(QUAI):
        a = i * 45
        for k, yang in enumerate(hao):
            cx, cy = pt(a, 66 + k * 7)
            w, h = 22, 4
            g = (f'<rect x="{_f(cx - w / 2)}" y="{_f(cy - h / 2)}" width="{w}" height="{h}" rx="1" class="cp-hao"/>' if yang else
                 f'<rect x="{_f(cx - w / 2)}" y="{_f(cy - h / 2)}" width="9" height="{h}" rx="1" class="cp-hao"/>'
                 f'<rect x="{_f(cx + w / 2 - 9)}" y="{_f(cy - h / 2)}" width="9" height="{h}" rx="1" class="cp-hao"/>')
            o.append(f'<g transform="rotate({a} {cx} {cy})">{g}</g>')
        o.append(_txt(a, 89, ten, "cp-quai-t"))
    R = 30
    o.append(f'<circle cx="{C}" cy="{C}" r="{R + 4}" class="cp-gold-ring"/>')
    o.append(f'<circle cx="{C}" cy="{C}" r="{R}" class="cp-yin"/>')
    o.append(f'<path d="M{C} {C - R}A{R} {R} 0 0 1 {C} {C + R}A{R / 2} {R / 2} 0 0 1 {C} {C}A{R / 2} {R / 2} 0 0 0 {C} {C - R}Z" class="cp-yang"/>')
    o.append(f'<circle cx="{C}" cy="{C - R / 2}" r="4.5" class="cp-yang"/><circle cx="{C}" cy="{C + R / 2}" r="4.5" class="cp-yin"/>')
    o.append(f'<path d="M{C} 3 L{C - 8} 17 L{C + 8} 17Z" class="cp-north"/>')
    return "".join(o)


def face_gon(dirs=None):
    """Mẫu C (31/12/2026): la bàn web rút gọn cho video: viền sơn mài, vạch độ, 8 hướng chữ to, Thái cực.
    Bỏ 24 sơn, bát quái, số độ để người xem đọc được trên điện thoại. dirs như face()."""
    by = dirs or {}
    st = "font-weight:700;font-size:{}px;fill:{}"
    o = [f'<circle cx="{C}" cy="{C}" r="198" class="cp-bezel"/>',
         f'<circle cx="{C}" cy="{C}" r="184" fill="none" stroke="#e2c06a" stroke-width="1.5"/>']
    for i in range(72):
        x0, y0 = pt(i * 5, 183)
        x1, y1 = pt(i * 5, 174 if i % 9 == 0 else 178)
        o.append(f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" stroke="#e9cf86" stroke-width="1.2"/>')
    for i, name in enumerate(DIRS):
        a, d = i * 45, by.get(name)
        fill = ("#d5ebd3" if d[1] else "#f6dcc4") if d else "#fbf5e8"
        o.append(f'<path d="{_ring(a - 22.5, a + 22.5, 70, 170)}" fill="{fill}" stroke="#c9a13b" stroke-width="1.5"/>')
    for i, name in enumerate(DIRS):
        a, d = i * 45, by.get(name)
        col = ("#2e6b37" if d[1] else "#9a4a1c") if d else ("#a3161a" if i == 0 else "#3b2a22")
        o.append(_txt(a, 132 if d else 122, name, "x").replace('class="x"', f'style="{st.format(19 if " " in name else 26, col)}"'))
        if d:
            o.append(_txt(a, 98, d[0], "x").replace('class="x"', f'style="{st.format(17, col)}"'))
    o.append(f'<circle cx="{C}" cy="{C}" r="70" fill="#7e1d1d" stroke="#c9a13b" stroke-width="2"/>')
    R = 40
    o.append(f'<circle cx="{C}" cy="{C}" r="{R + 4}" class="cp-gold-ring"/><circle cx="{C}" cy="{C}" r="{R}" class="cp-yin"/>')
    o.append(f'<path d="M{C} {C - R}A{R} {R} 0 0 1 {C} {C + R}A{R / 2} {R / 2} 0 0 1 {C} {C}A{R / 2} {R / 2} 0 0 0 {C} {C - R}Z" class="cp-yang"/>')
    o.append(f'<circle cx="{C}" cy="{C - R / 2}" r="6" class="cp-yang"/><circle cx="{C}" cy="{C + R / 2}" r="6" class="cp-yin"/>')
    o.append(f'<path d="M{C} 3 L{C - 8} 17 L{C + 8} 17Z" class="cp-north"/>')
    return "".join(o)


def css_scoped(sel):
    """CSS của la bàn chỉ áp vào phần tử sel (trang video có nhiều chữ khác)."""
    out = []
    for rule in CSS.replace("\n", "").split("}"):
        if "{" in rule:
            s, body = rule.split("{", 1)
            out.append(",".join(f"{sel} {x.strip()}" for x in s.split(",")) + "{" + body + "}")
    return "".join(out)


def ten_huong(s):
    """'Chính Nam' (dữ liệu lịch) → 'Nam' (tên trên la bàn)."""
    return (s or "").replace("Chính ", "").strip()
