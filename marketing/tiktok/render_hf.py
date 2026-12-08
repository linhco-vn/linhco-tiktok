"""Dựng hình video lịch ngày bằng HyperFrames (HTML → video), bản THỬ NGHIỆM song song với render.py.

Dùng: python render_hf.py script.json timing.json out.mp4
- Cùng đầu vào, cùng đầu ra với render.py: video câm 1080×1920 30 hình/giây + out.plan.json (cùng mốc cảnh),
  nên build.py ghép giọng đọc và nhạc y như cũ.
- Mốc thời gian từng cảnh lấy thẳng từ render.plan(), không tính lại.
- Cần: Node ≥ 22, Chrome, FFmpeg; gói npm hyperframes + gsap (cài ở thư mục HF_HOME, mặc định ./hf_node).
Phông chữ: FONT_DIR (ttf như render.py); không có thì dùng FONTSOURCE_DIR (woff2 của @fontsource, để thử cục bộ).
"""
import html
import json
import os
import random
import shutil
import subprocess
import sys

import render as R  # dùng chung plan(), chunks(), items_of(), DIRS, CHI12, MIN_DUR…

W, H, FPS, CX = R.W, R.H, R.FPS, R.CX
HERE = R.HERE
HF_HOME = os.environ.get("HF_HOME", os.path.join(HERE, "hf_node"))
BAND_Y = R.BAND_Y
E = html.escape
MOI = R.MOI


def font_faces(dst):
    """@font-face cho 3 phông của Linh Cơ, chép phông vào thư mục dự án."""
    fd = R.FONT_DIR
    css = []
    ttf = {"vn": ("BeVietnamPro-SemiBold.ttf", 600), "vnb": ("BeVietnamPro-Bold.ttf", 700)}
    if all(os.path.exists(os.path.join(fd, f)) for f, _ in ttf.values()):
        for f, wgt in ttf.values():
            shutil.copy(os.path.join(fd, f), dst)
            css.append(f"@font-face{{font-family:'Be Vietnam Pro';font-weight:{wgt};src:url('{f}')}}")
        shutil.copy(os.path.join(fd, "PlayfairDisplay-VF.ttf"), dst)
        css.append("@font-face{font-family:'Playfair Display';font-weight:400 900;src:url('PlayfairDisplay-VF.ttf')}")
        return "\n".join(css)
    fs = os.environ.get("FONTSOURCE_DIR", os.path.join(HF_HOME, "node_modules", "@fontsource"))
    ranges = {"vietnamese": "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB",
              "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
              "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"}
    for fam, pkg, wgts in (("Be Vietnam Pro", "be-vietnam-pro", (600, 700)), ("Playfair Display", "playfair-display", (700,))):
        for wgt in wgts:
            for sub, rng in ranges.items():
                f = f"{pkg}-{sub}-{wgt}-normal.woff2"
                shutil.copy(os.path.join(fs, pkg, "files", f), dst)
                css.append(f"@font-face{{font-family:'{fam}';font-weight:{wgt};src:url('{f}');unicode-range:{rng}}}")
    return "\n".join(css)


CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#3a0b0d}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:'Be Vietnam Pro',sans-serif;font-weight:600;color:#2b211c}
.full{position:absolute;left:0;top:0;width:1080px;height:1920px}
.serif{font-family:'Playfair Display',serif;font-weight:700}
.b{font-weight:700}
#bgGrad{background:radial-gradient(ellipse 70% 55% at 50% 42%,#8f2622 0%,#6a1517 45%,#340a0c 100%)}
#lotus{position:absolute;width:820px;left:95px;top:250px;opacity:.10}
.dust{position:absolute;border-radius:50%;background:#f3d58b;filter:blur(1.2px)}
.photo{overflow:hidden}
.photo img{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;transform-origin:50% 45%}
#shade{background:linear-gradient(to bottom,rgba(0,0,0,.65) 0%,rgba(0,0,0,.30) 18%,rgba(0,0,0,.30) 55%,rgba(0,0,0,.75) 100%)}
.dim{background:rgba(20,6,4,.35)}
#header{position:absolute;top:150px;left:0;width:1080px;height:150px;display:flex;align-items:center;justify-content:center;padding-right:70px;gap:16px}
#header img{width:64px;height:64px}
#header .brand{font-size:46px;color:#f3e4b8}
#header .hsub{font-size:30px;color:#f8eedc}
.ailabel{position:absolute;top:302px;left:0;width:1010px;text-align:center}
.ailabel span{display:inline-block;background:rgba(0,0,0,.47);color:#f0e8da;font-size:24px;padding:4px 18px;border-radius:20px}
#band{position:absolute;top:1572px;left:0;width:1010px;text-align:center}
#band>div{display:inline-block;background:rgba(28,12,8,.8);border:2px solid rgba(214,172,92,.85);border-radius:22px;padding:6px 32px 10px}
#band .l1{font-size:40px;font-weight:700;color:#e8c46a;line-height:48px}
#band .l2{font-size:29px;color:#fcf6ec;line-height:40px}
.scene{position:absolute;left:0;top:0;width:1080px;height:1920px}
.card{position:absolute;background:#fbf5e8;border:4px solid #e8c46a;border-radius:34px;box-shadow:0 14px 40px rgba(0,0,0,.45)}
.card.warm{background:#fffaee}
.ctitle{text-align:center;color:#7e1d1d}
.row{position:absolute;left:30px;width:800px;height:96px;border-radius:22px;background:#f8eedc;display:flex;align-items:center;justify-content:space-between;padding:0 30px}
.row .k{font-size:36px;color:#6e625a}.row .v{font-size:44px;font-weight:700}
.tile{position:absolute;width:250px;height:230px;border-radius:28px;background:#fdf4dc;border:4px solid #e8c46a;text-align:center}
.tile .chi{font-size:76px;color:#7e1d1d;margin-top:22px;line-height:110px}
.tile .rg{font-size:34px}
.li{position:absolute;left:40px;width:780px;height:100px;display:flex;align-items:center;gap:28px}
.li .dot{flex:none;width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:44px;font-weight:700}
.li .t{font-weight:700;white-space:nowrap}
.sub{position:absolute;left:0;width:1010px;display:flex;justify-content:center}
.sub div{max-width:1020px;background:rgba(28,12,8,.80);border:2px solid rgba(214,172,92,.86);border-radius:26px;padding:16px 35px 20px;color:#fffaf0;font-weight:700;text-align:center;white-space:nowrap}
.cal{position:absolute;width:520px;height:470px;background:#fffbf0;border:4px solid #e8c46a;border-radius:26px;box-shadow:0 12px 34px rgba(0,0,0,.45);text-align:center;overflow:visible}
.cal .band{height:90px;background:#7e1d1d;border-radius:22px 22px 0 0;color:#f3e4b8;font-size:40px;font-weight:700;line-height:90px}
.cal .ring{position:absolute;top:-14px;width:28px;height:28px;border-radius:50%;background:#5a4632;border:3px solid #e8c46a}
.cal .num{font-family:"Playfair Display",serif;font-weight:700;color:#7e1d1d;font-size:220px;line-height:250px}
.cal .thu{font-size:42px;font-weight:700;margin-top:-6px}.cal .am{font-size:30px;color:#6e625a;margin-top:10px}
.card{overflow:hidden}
.glint{position:absolute;top:-20%;left:0;width:180px;height:140%;background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,244,214,.75) 50%,rgba(255,255,255,0) 100%);transform:translateX(-400px) rotate(12deg);pointer-events:none;mix-blend-mode:screen}
.sub span{display:inline-block}
.mist{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,236,200,.22) 0%,rgba(255,236,200,0) 70%);filter:blur(30px)}
.spark{position:absolute;width:10px;height:10px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 12px 4px rgba(255,214,102,.8)}
.ring{pointer-events:none}
.flash{position:absolute;left:0;top:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 45%,rgba(255,226,160,.55),rgba(255,226,160,0) 60%);opacity:0}
.stroke{color:#f3e4b8;text-shadow:0 0 2px #280808,3px 3px 0 #280808,-3px 3px 0 #280808,3px -3px 0 #280808,-3px -3px 0 #280808,0 6px 18px rgba(0,0,0,.6)}
"""


_MEAS = None


def lines_html(text, kind, size, maxw):
    """Ngắt dòng tiếng Việt giống render.py (đo bằng đúng phông), nối bằng <br>."""
    global _MEAS
    from PIL import Image, ImageDraw
    _MEAS = _MEAS or ImageDraw.Draw(Image.new("RGB", (1, 1)))
    return "<br>".join(E(x) for x in R.balanced(_MEAS, text, R.font(kind, size), maxw))


def card(x, y, w, h, inner, warm=False, cid=""):
    """Thẻ tâm (x, y) rộng w cao h."""
    return (f'<div class="card{" warm" if warm else ""}" id="{cid}" style="left:{x - w / 2}px;top:{y - h / 2}px;width:{w}px;height:{h}px">'
            f'{inner}<div class="glint"></div></div>')


def cal_html(cid, dd, mm, yy, thu, am, x, y):
    return (f'<div class="cal" id="{cid}" style="left:{x - 260}px;top:{y - 235}px"><span class="ring" style="left:110px"></span>'
            f'<span class="ring" style="right:110px"></span><div class="band">THÁNG {mm} · {yy}</div><div class="num">{dd}</div>'
            f'<div class="thu">{E(thu)}</div><div class="am">{E(am)}</div></div>')


def title_moi(p, ln, d, dur, fx):
    import datetime as _dt
    s, l = d["solar"], d["lunar"]
    wi = d.get("weekdayIndex", 1)
    yd = _dt.date(s["year"], s["month"], s["day"]) - _dt.timedelta(days=1)
    title = ln.get("title") or ln["sub"]
    out = cal_html(f"{p}today", s["day"], s["month"], s["year"], d["weekday"], f"Âm lịch {l['day']}/{l['month']} · năm {d['yearCanChi']}", CX, 615)
    out += cal_html(f"{p}yest", yd.day, yd.month, yd.year, R.THU[(wi + 6) % 7], f"Âm lịch {l['day'] - 1}/{l['month']}" if l["day"] > 1 else "", CX, 615)
    out += (f'<div id="{p}t" class="serif stroke" style="position:absolute;left:{CX - 460}px;top:880px;width:920px;text-align:center;'
            f'font-size:84px;line-height:104px;white-space:nowrap">{lines_html(title, "serif", 84, 900)}</div>')
    fx.append((f"#{p}yest", {"rotationX": 0, "opacity": 1, "transformOrigin": "50% 0%", "transformPerspective": 900},
               {"rotationX": -100, "opacity": 0, "ease": "power2.in"}, 0.15, 0.65))
    fx.append((f"#{p}today", {"scale": 1}, {"scale": 1.03, "ease": "none"}, 0.9, 3.0))
    rnd = random.Random(9)
    for k in range(16):  # tia vàng bắn ra khi tờ lịch cũ bay lên
        ang = rnd.uniform(-170, -10)
        import math
        dist = rnd.uniform(160, 360)
        out += f'<div class="spark" id="{p}sp{k}" style="left:{CX + rnd.uniform(-240, 240):.0f}px;top:385px;opacity:0"></div>'
        fx.append((f"#{p}sp{k}", {"x": 0, "y": 0, "opacity": 1, "scale": rnd.uniform(.6, 1.4)},
                   {"x": math.cos(math.radians(ang)) * dist, "y": math.sin(math.radians(ang)) * dist, "opacity": 0, "scale": 0.2, "ease": "power2.out"},
                   0.45 + rnd.uniform(0, 0.2), rnd.uniform(0.7, 1.1)))
    fx.append((f"#{p}t", {"opacity": 0, "scale": 0.9}, {"opacity": 1, "scale": 1, "ease": "back.out(1.6)"}, 0.6, 0.5))
    return out


def hours_moi(p, d, dur, fx):
    import math
    hours = d["goodHours"]
    R0, ox, oy = 310, 440, 490
    step = min(0.55, max(0.3, (dur - 1.2) / max(1, len(hours))))
    goodi = {h["index"]: h for h in hours}
    sec, lab, lines = "", "", ""
    for i in range(12):
        a0, a1 = math.radians(i * 30 - 15), math.radians(i * 30 + 15)
        r = R0 - 8
        if i in goodi:
            sec += (f'<path id="{p}sec{i}" opacity="0" fill="#e8c46a" d="M{ox} {oy} L{ox + math.sin(a0) * r:.1f} {oy - math.cos(a0) * r:.1f} '
                    f'A{r} {r} 0 0 1 {ox + math.sin(a1) * r:.1f} {oy - math.cos(a1) * r:.1f} Z"/>')
        lines += (f'<line x1="{ox + math.sin(a0) * 120:.1f}" y1="{oy - math.cos(a0) * 120:.1f}" x2="{ox + math.sin(a0) * (R0 - 6):.1f}" '
                  f'y2="{oy - math.cos(a0) * (R0 - 6):.1f}" stroke="#e6d2a0" stroke-width="2"/>')
        a = math.radians(i * 30)
        x, y = ox + math.sin(a) * 235, oy - math.cos(a) * 235
        lab += f'<text id="{p}lb{i}" x="{x:.1f}" y="{y + 4:.1f}" text-anchor="middle" font-family="Playfair Display" font-weight="700" font-size="38" fill="#968778">{R.CHI12[i]}</text>'
        if i in goodi:
            lab += (f'<text id="{p}rg{i}" opacity="0" x="{x:.1f}" y="{y + 34:.1f}" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="700" '
                    f'font-size="22" fill="#2b211c">{E(goodi[i]["range"].replace("–", "-"))}</text>')
    hand = (f'<g id="{p}hand"><line x1="{ox}" y1="{oy}" x2="{ox}" y2="{oy - 112}" stroke="#7e1d1d" stroke-width="12" stroke-linecap="round"/></g>'
            f'<circle cx="{ox}" cy="{oy}" r="20" fill="#7e1d1d" stroke="#e8c46a" stroke-width="4"/>'
            f'<text x="{ox}" y="{oy + 70}" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="700" font-size="30" fill="#6e625a">Giờ tốt</text>')
    svg = (f'<svg width="880" height="860" style="position:absolute;left:0;top:0">'
           f'<circle cx="{ox}" cy="{oy}" r="{R0}" fill="#fdf4dc" stroke="#e8c46a" stroke-width="6"/>{sec}{lines}'
           f'<circle cx="{ox}" cy="{oy}" r="118" fill="#fffbf0" stroke="#e8c46a" stroke-width="3"/>{lab}{hand}</svg>')
    inner = f'<div class="serif ctitle" style="font-size:58px;margin-top:30px;position:relative;z-index:1">Giờ hoàng đạo</div>{svg}'
    out = card(CX, 800, 880, 860, inner, cid=f"{p}c")
    fx.append((f"#{p}c", {"opacity": 0, "scale": 0.92}, {"opacity": 1, "scale": 1, "ease": "back.out(1.6)"}, 0, 0.5))
    if hours:
        prev = hours[0]["index"] * 30 - 60
        fx.append((f"#{p}hand", {"rotation": prev, "svgOrigin": f"{ox} {oy}"}, {"rotation": prev, "ease": "none"}, 0, 0.01))
        for k, h in enumerate(hours):
            cur = h["index"] * 30
            fx.append((f"#{p}hand", {"rotation": prev, "svgOrigin": f"{ox} {oy}"}, {"rotation": cur, "ease": "power2.inOut", "immediateRender": False}, 0.3 + k * step, 0.3))
            fx.append((f"#{p}sec{h['index']}", {"opacity": 0}, {"opacity": 1}, 0.6 + k * step, 0.15))
            fx.append((f"#{p}rg{h['index']}", {"opacity": 0}, {"opacity": 1}, 0.6 + k * step, 0.15))
            fx.append((f"#{p}lb{h['index']}", {"fill": "#968778"}, {"fill": "#7e1d1d", "immediateRender": False}, 0.6 + k * step, 0.15))
            prev = cur
    return out


def scene_html(i, sc, d):
    """HTML của một cảnh + danh sách hiệu ứng (selector, kiểu, thời điểm trong cảnh, thông số)."""
    ln, kind, dur = sc["line"], sc["line"]["scene"], sc["dur"]
    p = f"s{i}"
    fx = []  # (selector, from_vars, to_vars, at, duration)
    pop = lambda sel, at=0.0, s0=0.9: fx.append((sel, {"opacity": 0, "scale": s0}, {"opacity": 1, "scale": 1, "ease": "back.out(1.6)"}, at, 0.5))
    slide = lambda sel, at, dx=60: fx.append((sel, {"opacity": 0, "x": dx}, {"opacity": 1, "x": 0, "ease": "power2.out"}, at, 0.35))
    out = ""
    if MOI and kind == "title":
        return title_moi(p, ln, d, dur, fx), fx
    if MOI and kind == "hours":
        return hours_moi(p, d, dur, fx), fx
    if kind == "title":
        title = ln.get("title") or ln["sub"]
        if len(title) < 18:
            title = title.upper()
        s, l = d["solar"], d["lunar"]
        chip = d["group"] if d.get("topic") else f"{d['weekday']} {s['day']}/{s['month']}  ·  {l['day']}/{l['month']} âm lịch"
        out = (f'<div id="{p}t" style="position:absolute;left:{CX - 470}px;top:430px;width:940px;text-align:center">'
               f'<div class="serif stroke" style="font-size:92px;line-height:116px;white-space:nowrap">{lines_html(title, "serif", 92, 900)}</div>'
               f'<div style="margin-top:34px"><span class="b" style="display:inline-block;background:rgba(126,29,29,.92);border:3px solid #e8c46a;'
               f'border-radius:41px;padding:14px 35px;font-size:40px;color:#fff6e4">{E(chip)}</span></div></div>')
        fx.append((f"#{p}t", {"scale": 1}, {"scale": 1.04, "ease": "none"}, 0, min(3.0, dur)))
    elif kind == "hook":
        s, l = d["solar"], d["lunar"]
        inner = (f'<div class="b ctitle" style="margin-top:40px;font-size:44px">{E(d["weekday"].upper())}</div>'
                 f'<div class="serif ctitle" style="font-size:250px;line-height:230px">{s["day"]}<span style="font-size:66px">/{s["month"]}/{s["year"]}</span></div>'
                 f'<div style="display:flex;justify-content:center;align-items:center;gap:30px;margin-top:40px">'
                 f'<div style="width:140px;height:140px;border-radius:50%;background:#e8c46a;border:4px solid #aa8228;text-align:center;color:#460c0e">'
                 f'<div class="serif" style="font-size:72px;line-height:90px">{l["day"]}</div><div style="font-size:24px">tháng {l["month"]}</div></div>'
                 f'<div><div style="font-size:32px;color:#6e625a">Âm lịch</div><div class="b" style="font-size:40px">năm {E(d["yearCanChi"])}</div></div></div>')
        out = card(CX, 640, 820, 640, inner, cid=f"{p}c")
        out += (f'<div id="{p}h" class="b stroke" style="position:absolute;left:{CX - 450}px;top:1000px;width:900px;text-align:center;'
                f'font-size:56px;line-height:74px;white-space:nowrap">{lines_html(ln["sub"], "bold", 56, 860)}</div>')
        fx.append((f"#{p}c", {"scale": 1}, {"scale": 1.03, "ease": "none"}, 0, 3.0))
    elif kind == "date":
        l = d["lunar"]
        rows = [("Âm lịch", f"{l['day']}/{l['month']}{' nhuận' if l['leap'] else ''} · năm {d['yearCanChi']}"),
                ("Ngày", d["dayCanChi"]), ("Tháng", d["monthCanChi"]), ("Tiết khí", d["solarTerm"])]
        h = 170 + 112 * len(rows)
        inner = '<div class="serif ctitle" style="font-size:52px;margin-top:40px">Hôm nay theo âm lịch</div>'
        step = max(0.35, (dur - 1.0) / len(rows))
        for k, (a, b) in enumerate(rows):
            inner += f'<div class="row" id="{p}r{k}" style="top:{150 + k * 112}px"><span class="k">{E(a)}</span><span class="v">{E(b)}</span></div>'
            slide(f"#{p}r{k}", 0.3 + k * step * 0.6)
        out = card(CX, 760, 860, h, inner, cid=f"{p}c")
        pop(f"#{p}c", 0, 0.92)
    elif kind == "god":
        good = d["hoangDao"]
        warn = (["Trùng ngày Tam Nương"] if d.get("tamNuong") else []) + (["Ngày Nguyệt Kỵ"] if d.get("nguyetKy") else [])
        inner = (f'<div style="text-align:center;margin-top:66px"><span class="b" style="display:inline-block;padding:14px 40px;border-radius:45px;'
                 f'font-size:50px;color:#fff;background:{"#24783c" if good else "#3c2828"}">{"NGÀY HOÀNG ĐẠO" if good else "NGÀY HẮC ĐẠO"}</span></div>'
                 f'<div class="serif ctitle" style="font-size:120px;line-height:170px;margin-top:20px">{E(d["dayGod"])}</div>'
                 f'<div style="text-align:center;font-size:46px">Trực {E(d["truc"])}</div>')
        for wtxt in warn:
            inner += (f'<div style="text-align:center;margin-top:24px"><span class="b" style="display:inline-block;padding:10px 35px;border-radius:37px;'
                      f'background:#fbe9e7;border:3px solid #b71c1c;color:#b71c1c;font-size:40px">{E(wtxt)}</span></div>')
        out = card(CX, 760, 860, 640, inner, warm=True, cid=f"{p}c")
        pop(f"#{p}c", 0, 0.85)
    elif kind == "hours":
        hours = d["goodHours"]
        inner = '<div class="serif ctitle" style="font-size:58px;margin-top:40px">Giờ hoàng đạo</div>'
        rows = (len(hours) + 2) // 3
        ch = 190 + 254 * rows
        out = card(CX, 780, 880, ch, inner, cid=f"{p}c")
        fx.append((f"#{p}c", {"opacity": 0}, {"opacity": 1}, 0, 0.3))
        x0 = CX - (3 * 250 + 2 * 24) / 2
        y0 = 780 - ch / 2 + 150
        step = min(0.3, max(0.15, (dur - 1.2) / max(1, len(hours))))
        for k, hr in enumerate(hours):
            r, c = divmod(k, 3)
            out += (f'<div class="tile" id="{p}h{k}" style="left:{x0 + c * 274}px;top:{y0 + r * 254}px">'
                    f'<div class="serif chi">{E(hr["chi"])}</div><div class="rg">{E(hr["range"].replace("–", " – "))}</div></div>')
            fx.append((f"#{p}h{k}", {"opacity": 0, "scale": 0.6}, {"opacity": 1, "scale": 1, "ease": "back.out(1.7)"}, 0.5 + k * step, 0.4))
    elif kind in ("do", "avoid"):
        good = kind == "do"
        items = R.items_of(d["shouldDo" if good else "shouldAvoid"])
        col = "#1e7b34" if good else "#b71c1c"
        h = 180 + 118 * len(items)
        inner = f'<div class="serif" style="text-align:center;font-size:60px;margin-top:40px;color:{col}">{"Nên làm" if good else "Nên tránh"}</div>'
        step = min(0.35, max(0.2, (dur - 1.0) / max(1, len(items))))
        for k, it in enumerate(items):
            t = it[:1].upper() + it[1:]
            size = 50 if len(t) <= 22 else max(32, int(50 * 22 / len(t)))
            mark = ('<svg width="44" height="44" viewBox="0 0 44 44"><path d="' + ("M9 23 L19 33 L36 12" if good else "M11 11 L33 33 M33 11 L11 33")
                    + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="70" stroke-dashoffset="70"/></svg>') if MOI else ("✓" if good else "✕")
            if MOI:
                fx.append((f"#{p}i{k} path", {"strokeDashoffset": 70}, {"strokeDashoffset": 0, "ease": "power2.out"}, 0.55 + k * step, 0.35))
            inner += (f'<div class="li" id="{p}i{k}" style="top:{165 + k * 118}px"><span class="dot" style="background:{col}">{mark}</span>'
                      f'<span class="t" style="font-size:{size}px">{E(t)}</span></div>')
            fx.append((f"#{p}i{k}", {"opacity": 0, "x": -80}, {"opacity": 1, "x": 0, "ease": "power2.out"}, 0.4 + k * step, 0.35))
        out = card(CX, 780, 860, h, inner, cid=f"{p}c")
        pop(f"#{p}c", 0, 0.92)
    elif kind == "dir":
        R_ = 230
        arrows = ""
        for k, (key, label, col) in enumerate((("hyThan", "Hỷ Thần", "#c8961e"), ("taiThan", "Tài Thần", "#b71c1c"))):
            ang = R.DIRS.get(d[key])
            if ang is None:
                continue
            arrows += (f'<g id="{p}a{k}" transform="rotate({ang} 300 300)"><g class="grow" style="transform-origin:300px 300px">'
                       f'<line x1="300" y1="300" x2="300" y2="{300 - R_ + 64}" stroke="{col}" stroke-width="16" stroke-linecap="round"/>'
                       f'<polygon points="300,{300 - R_ + 50} 278,{300 - R_ + 96} 322,{300 - R_ + 96}" fill="{col}"/></g></g>')
            fx.append((f"#{p}a{k} .grow", {"scale": 0}, {"scale": 1, "ease": "power2.out"}, 0.5 + k * max(0.6, dur * 0.3), 0.5))
        labels = "".join(f'<text x="{300 + x}" y="{300 + y + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#6e625a">{t}</text>'
                         for t, x, y in (("Bắc", 0, -R_ + 22), ("Nam", 0, R_ - 22), ("Đông", R_ - 34, 0), ("Tây", -R_ + 30, 0)))
        svg = (f'<svg width="600" height="600" style="position:absolute;left:130px;top:110px">'
               f'<circle cx="300" cy="300" r="{R_}" fill="#fdf4dc" stroke="#e8c46a" stroke-width="6"/>'
               f'<circle cx="300" cy="300" r="{R_ - 36}" fill="none" stroke="#e6d2a0" stroke-width="2"/>{labels}{arrows}'
               f'<circle cx="300" cy="300" r="16" fill="#7e1d1d"/></svg>')
        legend = "".join(f'<div class="b" style="display:flex;align-items:center;gap:20px;font-size:46px;color:{c};margin-left:150px;margin-top:{18 if k else 0}px">'
                         f'<span style="width:40px;height:40px;border-radius:50%;background:{c}"></span>{lb}: {E(d[key])}</div>'
                         for k, (key, lb, c) in enumerate((("hyThan", "Hỷ Thần", "#c8961e"), ("taiThan", "Tài Thần", "#b71c1c"))))
        inner = (f'<div class="serif ctitle" style="font-size:58px;margin-top:36px">Hướng xuất hành</div>{svg}'
                 f'<div style="position:absolute;top:690px;left:0;width:100%">{legend}</div>')
        out = card(CX, 800, 860, 860, inner, cid=f"{p}c")
        fx.append((f"#{p}c", {"opacity": 0}, {"opacity": 1}, 0, 0.3))
    elif kind == "xung":
        chi = d["dayCanChi"].split()[-1]
        x = R.CHI12[(R.CHI12.index(chi) + 6) % 12]
        inner = ('<div class="serif ctitle" style="font-size:56px;margin-top:44px">Tuổi xung hôm nay</div>'
                 f'<div style="margin:30px auto 0;width:300px;height:300px;border-radius:50%;background:#fbe9e7;border:6px solid #b71c1c;'
                 f'display:flex;align-items:center;justify-content:center"><span class="serif" style="font-size:120px;color:#b71c1c">{E(x)}</span></div>'
                 f'<div style="text-align:center;font-size:38px;color:#6e625a;margin-top:30px">Ngày {E(d["dayCanChi"])}</div>')
        out = card(CX, 800, 820, 560, inner, warm=True, cid=f"{p}c")
        pop(f"#{p}c", 0, 0.85)
        if MOI:
            for k in range(3):
                out += (f'<div class="ring" id="{p}rg{k}" style="position:absolute;left:{CX - 150}px;top:{800 - 280 + 30 + 130}px;width:300px;height:300px;'
                        f'border-radius:50%;border:6px solid #b71c1c;opacity:0"></div>')
                fx.append((f"#{p}rg{k}", {"scale": 1, "opacity": 0.7}, {"scale": 1.45, "opacity": 0, "ease": "power1.out"}, 0.5 + k * 0.7, 1.0))
    elif kind == "cta":
        inner = ('<div style="text-align:center;margin-top:60px"><img src="favicon.png" style="width:170px;height:170px"></div>'
                 '<div class="serif ctitle" style="font-size:104px;line-height:130px">linhco.vn</div>'
                 '<div class="b" style="text-align:center;font-size:50px;margin-top:16px">Lịch âm · Tử vi · Giải mộng</div>'
                 '<div style="text-align:center;font-size:42px;color:#6e625a;margin-top:24px">Lịch âm, giờ tốt mỗi ngày</div>'
                 f'<div class="b" id="{p}fl" style="text-align:center;font-size:42px;color:#7e1d1d;margin-top:18px">Theo dõi để xem lịch mỗi ngày!</div>')
        if MOI:
            fx.append((f'tl.to("#{p}fl",{{keyframes:[{{scale:1.1,duration:.25}},{{scale:1,duration:.25}},{{scale:1.1,duration:.25}},{{scale:1,duration:.25}}]}},{{T}});', None, None, 0.9, 0))
        out = card(CX, 780, 860, 700, inner, warm=True, cid=f"{p}c")
        pop(f"#{p}c", 0, 0.88)
    return out, fx


def _meas():
    global _MEAS
    from PIL import Image, ImageDraw
    _MEAS = _MEAS or ImageDraw.Draw(Image.new("RGB", (1, 1)))
    return _MEAS


def build_html(script, scenes, total, proj):
    d = script["day"]
    rnd = random.Random(7)
    js = []

    def tw(sel, frm, to, at, dur):
        js.append(f"tl.fromTo({json.dumps(sel)},{json.dumps(frm)},{json.dumps({**to, 'duration': round(dur, 3)})},{at:.3f});")

    body = ['<div class="full" id="bgGrad"></div><img id="lotus" src="lotus.png">']
    tw("#lotus", {"rotation": -4, "y": -10}, {"rotation": 4, "y": 10, "ease": "sine.inOut"}, 0, total)
    for k in range(70):  # bụi vàng bay lên chậm
        sp, r = rnd.uniform(18, 60), rnd.uniform(1.5, 4.5)
        x, y = rnd.uniform(0, W), rnd.uniform(0, H + sp * total)
        body.append(f'<div class="dust" id="d{k}" style="left:{x:.0f}px;top:{y:.0f}px;width:{2 * r:.1f}px;height:{2 * r:.1f}px;opacity:{rnd.uniform(.25, .85):.2f}"></div>')
        tw(f"#d{k}", {"y": 0}, {"y": round(-sp * total), "ease": "none"}, 0, total)

    if MOI:  # sương khói trôi chậm
        for k in range(4):
            sz = rnd.uniform(500, 800)
            body.append(f'<div class="mist" id="m{k}" style="left:{rnd.uniform(-200, 700):.0f}px;top:{rnd.uniform(200, 1500):.0f}px;width:{sz:.0f}px;height:{sz:.0f}px"></div>')
            tw(f"#m{k}", {"x": 0, "y": 0}, {"x": rnd.uniform(-160, 160), "y": rnd.uniform(-220, -80), "ease": "sine.inOut"}, 0, total)
    XF = 0.7 if MOI else 0.45  # thời gian chuyển ảnh
    # Ảnh nền theo đoạn: các cảnh liền nhau cùng ảnh gộp một khung, đổi ảnh thì mờ dần 0,45 s
    os.makedirs(os.path.join(proj, "img"), exist_ok=True)
    segs = []
    for sc in scenes:
        if not sc["img"]:
            continue
        if segs and segs[-1]["k"] == sc["imgk"]:
            segs[-1]["end"] = sc["start"] + sc["dur"]
        else:
            segs.append({"k": sc["imgk"], "img": sc["img"], "start": sc["start"], "end": sc["start"] + sc["dur"]})
    for j, sg in enumerate(segs):
        name = f"img/{j:02d}{os.path.splitext(sg['img'])[1]}"
        shutil.copy(sg["img"], os.path.join(proj, name))
        end = total if j == len(segs) - 1 else segs[j + 1]["start"] + XF
        dur = end - sg["start"]
        body.append(f'<div class="full photo clip" id="p{j}" data-start="{sg["start"]:.3f}" data-duration="{dur:.3f}" data-track-index="1">'
                    f'<img src="{name}" id="pi{j}"></div>')
        z0, z1 = (1.14, 1.24) if sg["k"] % 2 == 0 else (1.24, 1.14)
        pan = 40 if sg["k"] % 3 else -40
        tw(f"#pi{j}", {"scale": z0, "x": -pan}, {"scale": z1, "x": pan, "ease": "none"}, sg["start"], dur)
        if j > 0 and MOI:  # ảnh mới nở ra từ giữa như cánh sen, kèm chớp sáng vàng
            tw(f"#p{j}", {"clipPath": "circle(0% at 50% 45%)"}, {"clipPath": "circle(120% at 50% 45%)", "ease": "power2.inOut"}, sg["start"], XF)
            body.append(f'<div class="flash clip" id="fl{j}" data-start="{sg["start"]:.3f}" data-duration="0.9" data-track-index="2"></div>')
            js.append(f'tl.to("#fl{j}",{{keyframes:[{{opacity:1,duration:.25}},{{opacity:0,duration:.6}}]}},{sg["start"]:.3f});')
        elif j > 0:
            tw(f"#p{j}", {"opacity": 0}, {"opacity": 1, "ease": "power1.inOut"}, sg["start"], 0.45)
    if segs:
        body.append(f'<div class="full clip" id="shade" data-start="{segs[0]["start"]:.3f}" data-duration="{total - segs[0]["start"]:.3f}" data-track-index="2"></div>')
        for i, sc in enumerate(scenes):  # cảnh thẻ trên ảnh: tối thêm một chút
            if sc["img"] and sc["line"]["scene"] in R.CARD_SCENES:
                body.append(f'<div class="full dim clip" data-start="{sc["start"]:.3f}" data-duration="{sc["dur"]:.3f}" data-track-index="3"></div>')
            if sc["img"] and (i == 0 or not scenes[i - 1]["img"] or scenes[i - 1]["img"] != sc["img"] or i == 0):
                pass
        # nhãn ảnh AI / tư liệu: hiện suốt các đoạn có ảnh
        for j, sg in enumerate(segs):
            tl_ = "Ảnh tư liệu" if "tu-lieu" in os.path.basename(sg["img"]) else "Hình ảnh tái hiện bằng AI"
            end = total if j == len(segs) - 1 else segs[j + 1]["start"]
            body.append(f'<div class="ailabel clip" data-start="{sg["start"]:.3f}" data-duration="{end - sg["start"]:.3f}" data-track-index="4"><span>{E(tl_)}</span></div>')

    body.append(f'<div id="header"><img src="favicon.png"><span class="serif brand">linhco.vn</span>'
                f'<span class="hsub">·&nbsp; {E(d.get("group") or "Lịch âm hôm nay")}</span></div>')

    for i, sc in enumerate(scenes):
        last = i == len(scenes) - 1
        dur = sc["dur"] + (0.6 if last else 0)
        inner, fx = scene_html(i, sc, d)
        body.append(f'<div class="scene clip" id="s{i}" data-start="{sc["start"]:.3f}" data-duration="{dur:.3f}" data-track-index="5">{inner}</div>')
        for sel, frm, to, at, du in fx:
            if frm is None:  # lệnh GSAP viết sẵn
                js.append(sel.replace("{T}", f"{sc['start'] + at:.3f}"))
            else:
                tw(sel, frm, to, sc["start"] + at, du)
        if MOI and f'id="s{i}c"' in inner:  # thẻ hiện từ nhòe sang rõ, rồi một vệt sáng vàng quét qua
            tw(f"#s{i}c", {"filter": "blur(14px)"}, {"filter": "blur(0px)", "ease": "power2.out"}, sc["start"], 0.45)
            tw(f"#s{i}c .glint", {"x": -400}, {"x": 1100, "ease": "power2.inOut"}, sc["start"] + 0.5, 0.9)
        if not last:
            tw(f"#s{i}", {"opacity": 1}, {"opacity": 0, "ease": "none"}, sc["start"] + sc["dur"] - 0.22, 0.22)
            if MOI:
                tw(f"#s{i}", {"filter": "blur(0px)"}, {"filter": "blur(10px)", "ease": "none"}, sc["start"] + sc["dur"] - 0.22, 0.22)
        kind = sc["line"]["scene"]
        if kind == "hook":
            continue
        story = kind in ("story", "title")
        parts = R.chunks(sc["line"]["sub"], 10) if kind == "story" else R.chunks(sc["line"]["sub"], 9)
        vd = max(0.5, sc["dur"] - R.LEAD - R.GAP)
        tot = sum(len(x) for x in parts)
        t0 = sc["start"] + R.LEAD - 0.1
        y = 1240 if kind == "story" else (1270 if kind == "title" else R.SUB_Y)
        acc = 0.0
        for j, part in enumerate(parts):
            a = sc["start"] + R.LEAD + acc if j else t0
            acc += len(part) / tot * vd
            b = sc["start"] + dur - (0 if last else 0.22) if j == len(parts) - 1 else sc["start"] + R.LEAD + acc
            sid = f"s{i}u{j}"
            size = 56 if kind == "story" else 54
            lines = R.balanced(_meas(), part, R.font("bold", size), 940 if kind == "story" else 880)
            if MOI:  # chữ đang đọc sáng lên và nảy nhẹ (ước theo số ký tự), giống render.py
                ws = part.split()
                c0 = sc["start"] + R.LEAD + (acc - len(part) / tot * vd)
                cd = len(part) / tot * vd
                totc, run, kw, rows = sum(len(w) + 1 for w in ws), 0, 0, []
                for line in lines:
                    spans = []
                    for wd in line.split():
                        t_on = max(a, c0 + cd * run / totc)
                        run += len(wd) + 1
                        spans.append(f'<span id="{sid}w{kw}">{E(wd)}</span>')
                        js.append(f'tl.to("#{sid}w{kw}",{{keyframes:[{{color:"#ffd666",scale:1.14,duration:0.09}},{{scale:1,duration:0.18}}],ease:"power1.out"}},{t_on:.3f});')
                        kw += 1
                    rows.append(" ".join(spans))
                inner_txt = "<br>".join(rows)
            else:
                inner_txt = "<br>".join(E(x) for x in lines)
            body.append(f'<div class="sub clip" id="{sid}" data-start="{a:.3f}" data-duration="{max(0.05, b - a):.3f}" data-track-index="6" '
                        f'style="top:{y}px;transform:translateY(-50%)"><div style="font-size:{size}px;line-height:{76 if kind == "story" else 70}px">{inner_txt}</div></div>')
            if j == 0:
                tw(f"#{sid}", {"opacity": 0}, {"opacity": 1}, a, 0.2)

    body.append('<div id="band"><div><div class="l1">linhco.vn</div><div class="l2">Lịch âm · Tử vi · Giải mộng · Văn khấn · Miễn phí</div></div></div>')
    return f"""<!doctype html>
<html lang="vi" data-resolution="portrait">
<head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="gsap.min.js"></script>
<style>{font_faces(proj)}{CSS}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="{total:.3f}" data-width="1080" data-height="1920" data-fps="{FPS}">
{chr(10).join(body)}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
window.__timelines = window.__timelines || {{}};
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>"""


def main():
    script = json.load(open(sys.argv[1], encoding="utf-8"))
    timing = json.load(open(sys.argv[2]))
    out = os.path.abspath(sys.argv[3])
    scenes, total = R.plan(script, timing)
    json.dump({"scenes": [{k: v for k, v in s.items() if k != "line"} | {"scene": s["line"]["scene"]} for s in scenes], "total": total},
              open(os.path.splitext(out)[0] + ".plan.json", "w"), indent=1)
    proj = os.path.splitext(out)[0] + "_hf"
    shutil.rmtree(proj, ignore_errors=True)
    os.makedirs(proj)
    pub = os.path.join(HERE, "../../web/public")
    for f in ("favicon.png", "lotus.png"):
        shutil.copy(os.path.join(pub, f), proj)
    shutil.copy(os.path.join(HF_HOME, "node_modules", "gsap", "dist", "gsap.min.js"), proj)
    with open(os.path.join(proj, "index.html"), "w", encoding="utf-8") as f:
        f.write(build_html(script, scenes, total, proj))
    if "--html" in sys.argv:  # chỉ dựng HTML để xem thử
        print(proj)
        return
    hf = os.path.join(HF_HOME, "node_modules", ".bin", "hyperframes")
    cmd = [hf, "render", "-o", out, "--fps", str(FPS), "-q", "looks", "--quiet"]
    if "--snap" in sys.argv:
        cmd = [hf, "snapshot", "--at", sys.argv[sys.argv.index("--snap") + 1]]
    subprocess.run(cmd, cwd=proj, check=True, env={**os.environ, "HYPERFRAMES_SKIP_SKILLS": "1", "HYPERFRAMES_NO_TELEMETRY": "1", "DO_NOT_TRACK": "1"})
    print(f"Đã dựng {out}: {total:.1f} giây (HyperFrames)", file=sys.stderr)


if __name__ == "__main__":
    main()
