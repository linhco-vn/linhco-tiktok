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

import numpy as np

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
#band{position:absolute;top:1440px;left:0;width:1010px;text-align:center}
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
.sub div{max-width:900px;background:rgba(28,12,8,.80);border:2px solid rgba(214,172,92,.86);border-radius:26px;padding:16px 35px 20px;color:#fffaf0;font-weight:700;text-align:center;white-space:nowrap}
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
/* lớp trang trí không tính khi kiểm tra chữ bị che */
.scene,.sub,#shade,.dim,.flash,.dust,.mist,.spark,.glint,.grain,.art .b1,.art .b2,.corner,.orn,#lotus,#bgGrad,.photo,.ailabel,#band,#header,.blk .stack,.page .perf,.head .in{pointer-events:none}
.scene *:not(.glint):not(.grain):not(.corner):not(.orn):not(.spark):not(.perf):not(.in):not(.stack){pointer-events:auto}
.sub div,.ailabel span,#band>div,#header *{pointer-events:auto}
.num-lining{font-variant-numeric:lining-nums}
/* giấy dó + viền vàng đôi + góc mây */
.art{position:absolute;overflow:hidden;border-radius:18px;background:radial-gradient(ellipse at 50% 30%,#fffaf0 0%,#f8ecd2 60%,#efdcb6 100%);
  box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 0 60px rgba(150,100,40,.18)}
.art .grain{position:absolute;inset:0;border-radius:18px;opacity:.35;mix-blend-mode:multiply}
.art .b1{position:absolute;inset:10px;border:3px solid #c9a24f;border-radius:12px}
.art .b2{position:absolute;inset:20px;border:1.5px solid rgba(201,162,79,.7);border-radius:8px}
.art .corner{position:absolute;width:86px;height:86px}
.atitle{position:absolute;left:0;width:100%;text-align:center;font-family:'Playfair Display',serif;font-weight:700;color:#7e1d1d;letter-spacing:1px}
.orn{position:absolute;left:50%;transform:translateX(-50%)}
/* lịch bóc */
.blk{position:absolute}
.blk .head{position:absolute;left:0;top:0;width:100%;height:118px;border-radius:16px 16px 6px 6px;
  background:linear-gradient(180deg,#9d2420 0%,#7a1517 55%,#5c0f11 100%);box-shadow:0 8px 18px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,220,160,.35)}
.blk .head .in{position:absolute;inset:8px;border:2px solid #d9b25c;border-radius:10px}
.blk .head .mt{position:absolute;left:0;top:0;width:100%;height:118px;line-height:118px;text-align:center;font-family:'Playfair Display',serif;font-weight:700;
  font-size:44px;letter-spacing:6px;color:#f6dc97;font-variant-numeric:lining-nums;text-shadow:0 2px 0 #3d0808}
.blk .stack{position:absolute;left:10px;right:10px;border-radius:0 0 10px 10px;background:#eadcbc;box-shadow:0 10px 24px rgba(0,0,0,.5)}
.page{position:absolute;left:14px;right:14px;top:110px;border-radius:0 0 8px 8px;background:radial-gradient(ellipse at 50% 35%,#fffcf3 0%,#f9efd8 75%,#f1e2c0 100%);
  box-shadow:0 2px 0 #d7c49b,0 4px 0 #e9dbbb,0 6px 0 #d2bf95;overflow:hidden}
.page .perf{position:absolute;left:0;top:0;width:100%;height:14px;background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(120,80,40,.25) 14px 20px)}
.page .wd{position:absolute;left:0;width:100%;text-align:center;font-weight:700;font-size:40px;letter-spacing:8px;color:#7e1d1d}
.page .dn{position:absolute;left:0;width:100%;text-align:center;font-family:'Playfair Display',serif;font-weight:800;color:#8e1c1c;
  font-variant-numeric:lining-nums;text-shadow:0 3px 0 rgba(120,40,20,.15)}
.page .lu{position:absolute;left:0;width:100%;display:flex;justify-content:center;align-items:center;gap:22px}
.page .lu .tx{text-align:left}
.page .lu .t1{font-size:34px;font-weight:700;color:#4a3426;line-height:44px}
.page .lu .t2{font-size:30px;color:#7a6550;line-height:40px}
.legend{position:absolute;left:0;width:100%;display:grid;grid-template-columns:repeat(3,262px);justify-content:center;gap:12px 14px}
.chip{display:flex;align-items:center;justify-content:center;gap:10px;height:70px;border-radius:40px;background:linear-gradient(180deg,#fff3d1,#f3d98f);
  border:2px solid #c9a24f;box-shadow:0 3px 8px rgba(120,80,20,.25)}
.chip .c1{font-family:'Playfair Display',serif;font-weight:700;font-size:41px;color:#7e1d1d}
.chip .c2{font-size:33px;font-weight:700;color:#4a3426;font-variant-numeric:lining-nums}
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


GRAIN = ('<svg class="grain" width="100%" height="100%"><filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/>'
         '<feColorMatrix values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .18  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#grainF)"/></svg>')
CORNER = ('<svg class="corner" viewBox="0 0 86 86" style="{pos}"><g fill="none" stroke="#c9a24f" stroke-width="3" stroke-linecap="round">'
          '<path d="M30 8 H78 M8 30 V78"/><path d="M8 8 m14 22 c0-12 8-22 20-22 c9 0 15 6 15 13 c0 6-5 10-10 10 c-5 0-8-4-7-8"/>'
          '<path d="M8 8 m4 52 c0-8 4-14 10-14 c5 0 8 3 8 7"/><path d="M8 8 m52 4 c-8 0-14 4-14 10 c0 5 3 8 7 8"/></g>'
          '<circle cx="15" cy="15" r="5" fill="#b0262a"/></svg>')
ORN = ('<svg class="orn" width="{w}" height="22" viewBox="0 0 {w} 22" style="top:{top}px"><g stroke="#c9a24f" stroke-width="2" fill="none">'
       '<line x1="0" y1="11" x2="{l1}" y2="11"/><line x1="{l2}" y1="11" x2="{w}" y2="11"/></g>'
       '<path d="M{c} 1 L{c1} 11 L{c} 21 L{c0} 11 Z" fill="#b0262a" stroke="#c9a24f" stroke-width="2"/>'
       '<circle cx="{d0}" cy="11" r="3.5" fill="#c9a24f"/><circle cx="{d1}" cy="11" r="3.5" fill="#c9a24f"/></svg>')


def orn(w, top):
    c = w / 2
    return ORN.format(w=w, top=top, c=c, c0=c - 12, c1=c + 12, l1=c - 30, l2=c + 30, d0=c - 22, d1=c + 22)


def art_frame(cid, x, y, w, h, inner):
    """Khung giấy dó: vân giấy, viền vàng đôi, bốn góc mây."""
    pos = ["left:14px;top:14px", "right:14px;top:14px;transform:scaleX(-1)", "left:14px;bottom:14px;transform:scaleY(-1)",
           "right:14px;bottom:14px;transform:scale(-1,-1)"]
    return (f'<div class="art" id="{cid}" style="left:{x - w / 2:.0f}px;top:{y - h / 2:.0f}px;width:{w}px;height:{h}px">{GRAIN}'
            f'<div class="b1"></div><div class="b2"></div>{"".join(CORNER.format(pos=q) for q in pos)}{inner}<div class="glint"></div></div>')


def cal_html(cid, dd, mm, yy, thu, am, x, y):
    return (f'<div class="cal" id="{cid}" style="left:{x - 260}px;top:{y - 235}px"><span class="ring" style="left:110px"></span>'
            f'<span class="ring" style="right:110px"></span><div class="band">THÁNG {mm} · {yy}</div><div class="num">{dd}</div>'
            f'<div class="thu">{E(thu)}</div><div class="am">{E(am)}</div></div>')


MOON = ('<svg width="96" height="96" viewBox="0 0 96 96"><defs><radialGradient id="mg{k}" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6d6"/>'
        '<stop offset="1" stop-color="#e9c46a"/></radialGradient></defs><circle cx="48" cy="48" r="44" fill="url(#mg{k})" stroke="#c9a24f" stroke-width="3"/>'
        '<circle cx="34" cy="36" r="6" fill="#e3bb5c" opacity=".5"/><circle cx="62" cy="62" r="4" fill="#e3bb5c" opacity=".5"/>'
        '<text x="48" y="50" text-anchor="middle" dominant-baseline="central" font-family="Playfair Display" font-weight="700" '
        'font-size="44" fill="#7e1d1d" style="font-variant-numeric:lining-nums">{n}</text></svg>')
PAGE_H = 456


def page_html(pid, dd, thu, ld, lm, canchi):
    """Một tờ lịch bóc: thứ / số ngày / hoa văn / trăng âm lịch. Mỗi dòng có ô riêng, không chồng nhau."""
    skip = ' data-bo-qua="1"' if pid.endswith("yest") else ""
    return (f'<div class="page" id="{pid}"{skip} style="height:{PAGE_H}px"><div class="perf"></div>'
            f'<div class="wd" style="top:30px;line-height:50px">{E(thu.upper())}</div>'
            f'<div class="dn" style="top:86px;font-size:206px;line-height:216px">{dd}</div>'
            f'{orn(380, 312)}'
            f'<div class="lu" style="top:346px;height:96px">{MOON.format(k=pid, n=ld)}'
            f'<div class="tx"><div class="t1">Tháng {lm} âm lịch</div><div class="t2">Năm {E(canchi)}</div></div></div></div>')


def title_moi(p, ln, d, dur, fx):
    import datetime as _dt
    import math
    s, l = d["solar"], d["lunar"]
    wi = d.get("weekdayIndex", 1)
    yd = _dt.date(s["year"], s["month"], s["day"]) - _dt.timedelta(days=1)
    title = ln.get("title") or ln["sub"]
    BW, top = 600, 345
    ld_y = l["day"] - 1 if l["day"] > 1 else 30
    lm_y = l["month"] if l["day"] > 1 else (l["month"] - 1 or 12)
    out = (f'<div class="blk" id="{p}blk" style="left:{CX - BW / 2}px;top:{top}px;width:{BW}px;height:{110 + PAGE_H + 10}px">'
           f'<div class="stack" style="top:118px;height:{PAGE_H + 6}px"></div>'
           f'{page_html(p + "today", s["day"], d["weekday"], l["day"], l["month"], d["yearCanChi"])}'
           f'{page_html(p + "yest", yd.day, R.THU[(wi + 6) % 7], ld_y, lm_y, d["yearCanChi"])}'
           f'<div class="head"><div class="in"></div><div class="mt">THÁNG {s["month"]} · {s["year"]}</div></div></div>')
    # tờ hôm qua bị bóc: nhấc góc, rồi bay lên và xoay đi
    fx.append((f'tl.to("#{p}yest",{{keyframes:[{{rotation:-4,y:-6,duration:.18,ease:"power1.out"}},'
               f'{{rotation:-26,x:160,y:-760,rotationX:-40,opacity:0,duration:.7,ease:"power2.in"}}],transformOrigin:"0% 0%",transformPerspective:900}},{{T}});', None, None, 0.15, 0))
    fx.append((f"#{p}blk", {"scale": 1}, {"scale": 1.03, "ease": "none", "transformOrigin": "50% 0%"}, 0.9, 3.0))
    rnd = random.Random(9)
    for k in range(16):  # tia vàng bắn ra khi tờ lịch cũ bay lên
        ang = rnd.uniform(-170, -10)
        dist = rnd.uniform(160, 360)
        out += f'<div class="spark" id="{p}sp{k}" style="left:{CX + rnd.uniform(-260, 260):.0f}px;top:{top + 120}px;opacity:0"></div>'
        fx.append((f"#{p}sp{k}", {"x": 0, "y": 0, "opacity": 1, "scale": rnd.uniform(.6, 1.4)},
                   {"x": math.cos(math.radians(ang)) * dist, "y": math.sin(math.radians(ang)) * dist, "opacity": 0, "scale": 0.2, "ease": "power2.out", "immediateRender": False},
                   0.4 + rnd.uniform(0, 0.2), rnd.uniform(0.7, 1.1)))
    # Câu hỏi dài (2–3 dòng) thì nhỏ chữ lại để đáy chữ không chạm phụ đề (tâm phụ đề câu mở y 1215).
    for fs in (84, 72, 64, 56):
        th, lh = lines_html(title, "serif", fs, 900), round(fs * 1.24)
        if 926 + (th.count("<br>") + 1) * lh <= 1088:
            break
    out += (f'<div id="{p}t" class="serif stroke" style="position:absolute;left:{CX - 460}px;top:926px;width:920px;text-align:center;'
            f'font-size:{fs}px;line-height:{lh}px;white-space:nowrap">{th}</div>')
    fx.append((f"#{p}t", {"opacity": 0, "scale": 0.9}, {"opacity": 1, "scale": 1, "ease": "back.out(1.6)"}, 0.6, 0.5))
    return out


CG_KEYS = ["ty", "suu", "dan", "mao", "thin", "ty2", "ngo", "mui", "than", "dau", "tuat", "hoi"]
PROJ = "."
PETAL = "M0,-60 C38,-92 40,-158 0,-194 C-40,-158 -38,-92 0,-60 Z"


def tem_src(k):
    """Tem đồng con giáp `k` đã cắt tròn đúng tâm (assets/con-giap/tem/<k>.png); chép vào dự án. Không có thì trả None."""
    src = os.path.join(HERE, "assets", "con-giap", "tem", f"{k}.png")
    if not os.path.exists(src):
        return None
    dst = os.path.join(PROJ, "cg", f"{k}.png")
    if not os.path.exists(dst):
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(src, dst)
    return f"cg/{k}.png"


SEAL = ('<svg width="{w}" height="{w}" viewBox="0 0 120 120"><defs><filter id="ink{k}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="{s}"/>'
        '<feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs><g filter="url(#ink{k})">'
        '<rect x="6" y="6" width="108" height="108" rx="12" fill="none" stroke="{c}" stroke-width="7"/>'
        '<rect x="16" y="16" width="88" height="88" rx="6" fill="{c}"/>'
        '<text x="60" y="62" text-anchor="middle" dominant-baseline="central" font-family="Playfair Display" font-weight="800" '
        'font-size="{fs}" fill="#fff4dc">{t}</text></g></svg>')
BULLET = ('<svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 3 C27 12 27 20 20 37 C13 20 13 12 20 3 Z" fill="{c}"/>'
          '<path d="M20 12 C31 14 36 22 37 30 C29 30 22 27 20 20 Z" fill="{c}" opacity=".7"/>'
          '<path d="M20 12 C9 14 4 22 3 30 C11 30 18 27 20 20 Z" fill="{c}" opacity=".7"/></svg>')


def list_moi(p, good, d, dur, fx):
    """Nên làm / Nên tránh: cuộn giấy dó mở ra giữa hai trục sơn đỏ; mỗi việc một dòng có hoa sen nhỏ;
    con dấu son "NÊN" / "KỴ" đóng xuống góc phải sau cùng."""
    items = R.items_of(d["shouldDo" if good else "shouldAvoid"])
    col = "#2f6b33" if good else "#9e1b1b"
    W, ROW, TOP = 860, 112, 190
    H = TOP + ROW * len(items) + 50
    cy = 790
    step = min(0.4, max(0.22, (dur - 1.6) / max(1, len(items))))
    _m = _meas()
    rows = ""
    for k, it in enumerate(items):
        t = it[:1].upper() + it[1:]
        size = 48
        while size > 30 and R.tw(_m, t, R.font("bold", size)) > W - 230:
            size -= 2
        rows += (f'<div id="{p}i{k}" style="position:absolute;left:96px;top:{TOP + k * ROW}px;width:{W - 170}px;height:{ROW}px;'
                 f'display:flex;align-items:center;gap:24px"><span style="flex:none;width:54px;height:54px;border-radius:50%;background:{col};'
                 f'box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),0 2px 4px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center">'
                 f'<svg width="34" height="34" viewBox="0 0 44 44"><path d="{"M9 23 L19 33 L36 12" if good else "M12 12 L32 32 M32 12 L12 32"}" fill="none" '
                 f'stroke="#fff8e6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="70" stroke-dashoffset="70"/></svg></span>'
                 f'<span class="b" style="font-size:{size}px;color:#3b2a1e;white-space:nowrap">{E(t)}</span></div>')
        if k:
            rows += (f'<div style="position:absolute;left:96px;top:{TOP + k * ROW}px;width:{W - 192}px;height:0;'
                     f'border-top:2px dotted rgba(176,140,70,.55)"></div>')
        fx.append((f"#{p}i{k}", {"opacity": 0, "x": -40}, {"opacity": 1, "x": 0, "ease": "power2.out"}, 0.75 + k * step, 0.4))
        fx.append((f"#{p}i{k} path", {"strokeDashoffset": 70}, {"strokeDashoffset": 0, "ease": "power2.out"}, 0.95 + k * step, 0.35))
    title = "Nên làm" if good else "Nên tránh"
    inner = (f'<div class="atitle" style="top:46px;font-size:64px;line-height:78px;color:{col}">{title}</div>{orn(380, 136)}{rows}'
             f'<div id="{p}seal" style="position:absolute;right:46px;top:40px;width:116px;height:116px;opacity:0" data-bo-qua="1">'
             f'{SEAL.format(w=116, k=p, s=sum(map(ord, str(p))) % 97 + 1, c="#b3261e", fs=40 if good else 52, t="NÊN" if good else "KỴ")}</div>')
    out = art_frame(f"{p}c", CX, cy, W, H, inner)
    # hai trục cuộn sơn đỏ, đầu bịt vàng
    # trục cuộn luôn nằm đúng mép giấy đang mở, chữ phía dưới trục chưa lộ ra → bộ kiểm tra chữ đè bỏ qua trục
    rod = lambda rid, y: (f'<div id="{rid}" data-bo-qua="1" style="position:absolute;left:{CX - W / 2 - 26}px;top:{y - 17}px;width:{W + 52}px;height:34px;border-radius:17px;'
                          f'background:linear-gradient(180deg,#c8473a 0%,#8e1c17 45%,#5a0f0c 100%);box-shadow:0 6px 14px rgba(0,0,0,.5)">'
                          f'<span style="position:absolute;left:-6px;top:-5px;width:30px;height:44px;border-radius:8px;background:linear-gradient(180deg,#f6dd95,#a87a2a)"></span>'
                          f'<span style="position:absolute;right:-6px;top:-5px;width:30px;height:44px;border-radius:8px;background:linear-gradient(180deg,#f6dd95,#a87a2a)"></span></div>')
    top_y, bot_y = cy - H / 2, cy + H / 2
    out += rod(f"{p}r0", top_y) + rod(f"{p}r1", bot_y)
    # cuộn mở: giấy lộ dần từ trên xuống, trục dưới trượt theo
    fx.append((f"#{p}c", {"clipPath": "inset(0% 0% 100% 0%)"}, {"clipPath": "inset(0% 0% 0% 0%)", "ease": "power2.inOut"}, 0.1, 0.7))
    fx.append((f"#{p}r1", {"y": -H}, {"y": 0, "ease": "power2.inOut"}, 0.1, 0.7))
    fx.append((f"#{p}r0", {"opacity": 0, "scaleX": 0.6}, {"opacity": 1, "scaleX": 1, "ease": "back.out(1.6)"}, 0, 0.3))
    fx.append((f"#{p}r1", {"opacity": 0}, {"opacity": 1, "ease": "none", "immediateRender": False}, 0, 0.15))
    # con dấu đóng xuống
    ts = 0.75 + len(items) * step + 0.1
    fx.append((f"#{p}seal", {"opacity": 0, "scale": 2.2, "rotation": -18}, {"opacity": 0.92, "scale": 1, "rotation": -8, "ease": "power4.in"}, ts, 0.28))
    fx.append((f'tl.to("#{p}c",{{keyframes:[{{x:-5,y:4,duration:.05}},{{x:4,y:-3,duration:.05}},{{x:0,y:0,duration:.06}}]}},{{T}});', None, None, ts + 0.28, 0))
    return out


def _fit(t, size, maxw, kind="bold"):
    while size > 30 and R.tw(_meas(), t, R.font(kind, size)) > maxw:
        size -= 2
    return size


def _items(d, good):
    return [it[:1].upper() + it[1:] for it in R.items_of(d["shouldDo" if good else "shouldAvoid"])]


def _seal_fx(p, fx, at):
    fx.append((f"#{p}seal", {"opacity": 0, "scale": 2.2, "rotation": -18}, {"opacity": 0.95, "scale": 1, "rotation": -8, "ease": "power4.in"}, at, 0.28))


def list_tre(p, good, d, dur, fx):
    """Mẫu thẻ tre: mỗi việc khắc trên một thanh tre, treo dưới tấm biển gỗ sơn đỏ."""
    items = _items(d, good)
    W, ROW, cy = 820, 118, 800
    H = 150 + ROW * len(items)
    x0, y0 = CX - W / 2, cy - H / 2
    step = min(0.4, max(0.22, (dur - 1.6) / max(1, len(items))))
    col = "#2f6b33" if good else "#9e1b1b"
    out = (f'<div id="{p}c" style="position:absolute;left:{x0}px;top:{y0}px;width:{W}px;height:{H}px">'
           # dây treo
           f'<div style="position:absolute;left:60px;top:60px;width:4px;height:{H - 80}px;background:#5a3a1e"></div>'
           f'<div style="position:absolute;right:60px;top:60px;width:4px;height:{H - 80}px;background:#5a3a1e"></div>'
           # biển gỗ sơn đỏ
           f'<div id="{p}hd" style="position:absolute;left:0;top:0;width:{W}px;height:120px;border-radius:14px;'
           f'background:linear-gradient(180deg,#a3291f,#6e1410);box-shadow:0 10px 24px rgba(0,0,0,.5),inset 0 2px 0 rgba(255,220,160,.4)">'
           f'<div style="position:absolute;inset:9px;border:2px solid #d9b25c;border-radius:9px"></div>'
           f'<div class="serif" style="position:absolute;left:0;top:0;width:100%;line-height:120px;text-align:center;font-size:62px;color:#f6dc97;'
           f'text-shadow:0 2px 0 #3d0808">{"Nên làm" if good else "Nên tránh"}</div></div>')
    for k, t in enumerate(items):
        y = 140 + k * ROW
        out += (f'<div id="{p}i{k}" style="position:absolute;left:30px;top:{y}px;width:{W - 60}px;height:{ROW - 18}px;border-radius:12px;'
                f'background:linear-gradient(180deg,#e9cf8f 0%,#d7b46b 40%,#c49a4e 100%);box-shadow:0 6px 12px rgba(0,0,0,.45),'
                f'inset 0 2px 0 rgba(255,245,210,.7),inset 0 -3px 0 rgba(110,70,20,.35)">'
                f'<div style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:12px;opacity:.35;'
                f'background:repeating-linear-gradient(90deg,transparent 0 46px,rgba(120,80,30,.35) 46px 48px)"></div>'
                f'<div style="position:absolute;left:{(W - 60) * .14:.0f}px;top:0;width:10px;height:100%;background:rgba(110,70,20,.35)"></div>'
                f'<div style="position:absolute;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:20px">'
                f'<span style="width:22px;height:22px;border-radius:50%;background:{col};box-shadow:0 0 0 4px rgba(255,240,200,.6)"></span>'
                f'<span class="b" style="font-size:{_fit(t, 50, W - 220)}px;color:#4a2a10;text-shadow:0 1px 0 rgba(255,240,200,.8)">{E(t)}</span></div></div>')
        fx.append((f"#{p}i{k}", {"opacity": 0, "rotation": -8, "y": -40, "transformOrigin": "50% 0%"},
                   {"opacity": 1, "rotation": 0, "y": 0, "ease": "elastic.out(1,0.5)"}, 0.5 + k * step, 0.8))
    out += '</div>'
    fx.append((f"#{p}hd", {"opacity": 0, "y": -60}, {"opacity": 1, "y": 0, "ease": "back.out(1.6)"}, 0, 0.5))
    return out


def list_sonmai(p, good, d, dur, fx):
    """Mẫu sơn mài: tấm sơn mài đen bóng, viền vàng, chữ vàng, con dấu son."""
    items = _items(d, good)
    W, ROW, cy = 860, 108, 800
    H = 210 + ROW * len(items) + 40
    step = min(0.4, max(0.22, (dur - 1.6) / max(1, len(items))))
    rows = ""
    for k, t in enumerate(items):
        rows += (f'<div id="{p}i{k}" style="position:absolute;left:110px;top:{200 + k * ROW}px;height:{ROW}px;display:flex;align-items:center;gap:26px">'
                 f'<span style="width:20px;height:20px;transform:rotate(45deg);background:{"#e8c46a" if good else "#d0402f"};'
                 f'box-shadow:0 0 10px rgba(232,196,106,.7)"></span>'
                 f'<span class="b" style="font-size:{_fit(t, 50, W - 260)}px;color:#f3dc9c">{E(t)}</span></div>')
        fx.append((f"#{p}i{k}", {"opacity": 0, "x": -30}, {"opacity": 1, "x": 0, "ease": "power2.out"}, 0.6 + k * step, 0.4))
    title = "Nên làm" if good else "Nên tránh"
    out = (f'<div class="card" id="{p}c" style="position:absolute;left:{CX - W / 2}px;top:{cy - H / 2}px;width:{W}px;height:{H}px;border-radius:18px;'
           f'background:radial-gradient(ellipse at 30% 20%,#3a2418 0%,#1a0d08 55%,#0c0604 100%);box-shadow:0 20px 50px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,220,160,.25)">'
           f'<div style="position:absolute;inset:12px;border:3px solid #c9a24f;border-radius:12px"></div>'
           f'<div style="position:absolute;inset:24px;border:1px solid rgba(201,162,79,.55);border-radius:8px"></div>'
           f'<div style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:18px;opacity:.5;'
           f'background:radial-gradient(circle at 80% 85%,rgba(255,220,150,.10) 0 3px,transparent 4px),radial-gradient(circle at 20% 70%,rgba(255,220,150,.08) 0 2px,transparent 3px)"></div>'
           f'<div class="serif" style="position:absolute;left:0;top:52px;width:100%;text-align:center;font-size:66px;line-height:80px;'
           f'background:linear-gradient(180deg,#fff0b8,#d9a441 60%,#a8741f);-webkit-background-clip:text;color:transparent">{title}</div>'
           f'{orn(380, 146)}{rows}'
           f'<div id="{p}seal" data-bo-qua="1" style="position:absolute;right:44px;top:40px;width:112px;height:112px;opacity:0">'
           f'{SEAL.format(w=112, k=p, s=sum(map(ord, str(p))) % 97 + 1, c="#c0392b", fs=40 if good else 52, t="NÊN" if good else "KỴ")}</div>'
           f'<div class="glint"></div></div>')
    fx.append((f"#{p}c", {"opacity": 0, "scale": 0.94}, {"opacity": 1, "scale": 1, "ease": "power2.out"}, 0, 0.5))
    _seal_fx(p, fx, 0.6 + len(items) * step + 0.1)
    return out


def list_giaydo(p, good, d, dur, fx):
    """Mẫu giấy đỏ câu đối: tờ giấy hồng điều rắc kim nhũ, chữ đen đậm, viền vàng."""
    items = _items(d, good)
    W, ROW, cy = 840, 110, 800
    H = 200 + ROW * len(items) + 40
    step = min(0.4, max(0.22, (dur - 1.6) / max(1, len(items))))
    rows = ""
    for k, t in enumerate(items):
        rows += (f'<div id="{p}i{k}" style="position:absolute;left:0;top:{196 + k * ROW}px;width:100%;height:{ROW}px;'
                 f'display:flex;align-items:center;justify-content:center;gap:22px">'
                 f'<span class="serif" style="font-size:44px;color:#f6dc97">{"✿" if good else "✕"}</span>'
                 f'<span class="b" style="font-size:{_fit(t, 52, W - 240)}px;color:#2a0c06">{E(t)}</span></div>')
        fx.append((f"#{p}i{k}", {"opacity": 0, "scale": 1.25}, {"opacity": 1, "scale": 1, "ease": "power3.out"}, 0.6 + k * step, 0.35))
    title = "Nên làm" if good else "Nên tránh"
    sp = "".join(f'radial-gradient(circle at {x}% {y}%,rgba(255,215,120,.85) 0 1.6px,transparent 2.5px),'
                 for x, y in ((12, 18), (33, 62), (71, 24), (86, 70), (54, 88), (22, 84), (64, 46), (90, 12), (8, 52), (44, 10)))
    out = (f'<div class="card" id="{p}c" style="position:absolute;left:{CX - W / 2}px;top:{cy - H / 2}px;width:{W}px;height:{H}px;border-radius:10px;'
           f'background:{sp}linear-gradient(160deg,#d63a2c 0%,#b8231a 55%,#8f1610 100%);box-shadow:0 20px 50px rgba(0,0,0,.55)">'
           f'<div style="position:absolute;inset:14px;border:3px solid #e8c46a;border-radius:6px"></div>'
           f'<div style="position:absolute;inset:24px;border:1.5px dashed rgba(232,196,106,.7);border-radius:4px"></div>'
           f'<div class="serif" style="position:absolute;left:0;top:50px;width:100%;text-align:center;font-size:70px;line-height:84px;color:#f6dc97;'
           f'text-shadow:0 3px 0 #5a0c08">{title}</div>'
           f'<div style="position:absolute;left:50%;top:150px;width:420px;height:3px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#e8c46a,transparent)"></div>'
           f'{rows}<div class="glint"></div></div>')
    fx.append((f"#{p}c", {"opacity": 0, "rotationY": -70, "transformPerspective": 1000}, {"opacity": 1, "rotationY": 0, "ease": "power3.out"}, 0, 0.6))
    return out


def hours_moi(p, d, dur, fx):
    """Giờ hoàng đạo: la bàn đồng, 12 cánh sen; cánh giờ tốt nở vàng. Giờ cụ thể ghi ở hàng thẻ bên dưới, không đè lên vòng."""
    import math
    hours = d["goodHours"]
    goodi = {h["index"]: h for h in hours}
    C, RR = 320, 300
    step = min(0.55, max(0.3, (dur - 1.4) / max(1, len(hours))))
    defs = ('<defs><linearGradient id="brz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dd95"/><stop offset=".35" stop-color="#b8862f"/>'
            '<stop offset=".6" stop-color="#f3d58b"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient>'
            '<radialGradient id="dsk"><stop offset="0" stop-color="#fdf6e3"/><stop offset="1" stop-color="#eedbb2"/></radialGradient>'
            '<linearGradient id="gp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e79a3c"/><stop offset=".55" stop-color="#f7c45e"/>'
            '<stop offset="1" stop-color="#fff0b8"/></linearGradient>'
            '<radialGradient id="sun" cx="45%" cy="40%"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#eba53a"/></radialGradient>'
            '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/>'
            '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>')
    g = (f'<circle cx="{C}" cy="{C}" r="{RR - 12}" fill="url(#dsk)"/>'
         f'<circle cx="{C}" cy="{C}" r="{RR}" fill="none" stroke="url(#brz)" stroke-width="18"/>'
         f'<circle cx="{C}" cy="{C}" r="{RR - 14}" fill="none" stroke="#c9a24f" stroke-width="1.5"/>'
         f'<circle cx="{C}" cy="{C}" r="218" fill="none" stroke="#d9c08a" stroke-width="1.2" stroke-dasharray="2 7"/>')
    for i in range(12):
        a = math.radians(i * 30 + 15)
        g += f'<circle cx="{C + math.sin(a) * RR:.1f}" cy="{C - math.cos(a) * RR:.1f}" r="5" fill="#7a4e17"/>'
    petals, labels = "", ""
    tem = all(os.path.exists(os.path.join(HERE, "assets", "con-giap", "tem", f"{k}.png")) for k in CG_KEYS)
    if tem:  # 12 tem đồng con giáp xếp quanh vòng; giờ tốt thì tem sáng và to lên
        RM, TS = 234, 114
        defs = defs.replace("</defs>", f'<clipPath id="tc"><circle cx="0" cy="0" r="{TS / 2}"/></clipPath>'
                            '<filter id="dimf"><feColorMatrix type="saturate" values="0.15"/></filter></defs>')
        g += f'<circle cx="{C}" cy="{C}" r="{RM + TS / 2 + 8}" fill="none" stroke="#c9a24f" stroke-width="1.2" stroke-dasharray="2 7"/>'
        for i, k in enumerate(CG_KEYS):
            tem_src(k)
            a = math.radians(i * 30)
            x, y = C + math.sin(a) * RM, C - math.cos(a) * RM
            img = f'<image href="cg/{k}.png" x="{-TS / 2}" y="{-TS / 2}" width="{TS}" height="{TS}" clip-path="url(#tc)"/>'
            petals += (f'<g transform="translate({x:.1f} {y:.1f})"><g id="{p}tm{i}" opacity=".55" filter="url(#dimf)">{img}'
                       f'<circle r="{TS / 2}" fill="none" stroke="#8a5a1c" stroke-width="3"/></g>')
            if i in goodi:
                petals += (f'<g id="{p}pg{i}" opacity="0"><circle r="{TS / 2 + 4}" fill="#f7c45e" filter="url(#glow)"/>{img}'
                           f'<circle r="{TS / 2}" fill="none" stroke="#f6dd95" stroke-width="4"/></g>')
            petals += '</g>'
            lx, ly = C + math.sin(a) * 124, C - math.cos(a) * 124
            labels += (f'<text id="{p}lb{i}" x="{lx:.1f}" y="{ly:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Playfair Display" '
                       f'font-weight="700" font-size="28" fill="#9a8a76">{R.CHI12[i]}</text>')
    else:
      for i in range(12):
        rot = f'translate({C} {C}) rotate({i * 30})'
        petals += (f'<g transform="{rot}"><path d="{PETAL}" fill="#f3e5c4" stroke="#d6ba80" stroke-width="1.6"/>'
                   f'<path d="M0,-72 L0,-180" stroke="#dcc79a" stroke-width="1.4"/></g>')
        if i in goodi:
            petals += (f'<g transform="{rot}"><g id="{p}pg{i}" opacity="0"><path d="{PETAL}" fill="url(#gp)" stroke="#c07d22" stroke-width="2" filter="url(#glow)"/>'
                       f'<path d="M0,-72 L0,-180" stroke="#fff3c4" stroke-width="2"/></g></g>')
        a = math.radians(i * 30)
        x, y = C + math.sin(a) * 246, C - math.cos(a) * 246
        labels += (f'<text id="{p}lb{i}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Playfair Display" '
                   f'font-weight="700" font-size="34" fill="#9a8a76">{R.CHI12[i]}</text>')
    rays = "".join(f'<line x1="{C}" y1="{C - 60}" x2="{C}" y2="{C - 74}" stroke="#e9a73c" stroke-width="5" stroke-linecap="round" '
                   f'transform="rotate({k * 30} {C} {C})"/>' for k in range(12))
    center = (f'<g id="{p}sun"><g id="{p}rays">{rays}</g><circle cx="{C}" cy="{C}" r="50" fill="url(#sun)" stroke="#c9862a" stroke-width="3"/></g>'
              f'<g id="{p}moon" opacity="0"><circle cx="{C}" cy="{C}" r="50" fill="#2d3550" stroke="#c9a24f" stroke-width="3"/>'
              f'<circle cx="{C - 4}" cy="{C}" r="36" fill="#f6e7b4"/><circle cx="{C + 12}" cy="{C - 9}" r="31" fill="#2d3550"/>'
              f'<circle cx="{C - 22}" cy="{C + 6}" r="4" fill="#e6d49a"/></g>')
    NL = 86 if tem else 176
    needle = (f'<g id="{p}hand"><path d="M{C - 6} {C - 58} L{C} {C - NL} L{C + 6} {C - 58} Z" fill="#7e1d1d" stroke="#e8c46a" stroke-width="2"/>'
              f'<circle cx="{C}" cy="{C - NL - 6}" r="9" fill="#e8c46a" stroke="#7e1d1d" stroke-width="3"/></g>')
    rows = max(1, (len(hours) + 2) // 3)
    # Hai hàng giờ (4–6 giờ tốt): la bàn nhỏ lại để đáy khung (≈1092) nằm trên phụ đề 2 dòng (tâm 1210, mép trên ≈1122).
    # Bản 440 cho mọi ngày làm phụ đề đè hàng giờ thứ hai (video 30/12, người dùng chụp lại 29/12/2026).
    # 31/12/2026 (người dùng: vòng giờ quá nhỏ): khung nhích lên (mép trên 290), vòng to hơn: 1 hàng 560, 2 hàng 490.
    DS, DT = (560 if rows == 1 else 490), 136  # (440 từ 29/12: hàng giờ chữ to hơn, cao 70) cỡ và vị trí la bàn trong khung (460: khung kết thúc trên phụ đề y≈1210, hàng giờ không bị phụ đề đè)
    svg = (f'<svg width="{DS}" height="{DS}" viewBox="0 0 640 640" style="position:absolute;left:{(880 - DS) // 2}px;top:{DT}px">{defs}{g}{petals}{needle}{center}{labels}</svg>')
    chips = "".join(f'<div class="chip" id="{p}ch{h["index"]}"><span class="c1">{E(h["chi"])}</span>'
                    f'<span class="c2">{E(h["range"].replace("-", "–"))}</span></div>' for h in hours)
    LT = DT + DS + 18
    H_ = LT + rows * 70 + (rows - 1) * 12 + 46
    inner = (f'<div class="atitle" style="top:40px;font-size:56px;line-height:68px">Giờ hoàng đạo</div>{orn(360, 112)}{svg}'
             f'<div class="legend" style="top:{LT}px">{chips}</div>')
    out = art_frame(f"{p}c", CX, 290 + H_ // 2, 880, H_, inner)  # mép trên cố định y=290, đáy tránh phụ đề
    fx.append((f"#{p}c", {"opacity": 0, "scale": 0.94}, {"opacity": 1, "scale": 1, "ease": "back.out(1.4)"}, 0, 0.5))
    fx.append((f"#{p}rays", {"rotation": 0, "svgOrigin": f"{C} {C}"}, {"rotation": 60, "ease": "none"}, 0, dur))
    for h in hours:
        fx.append((f"#{p}ch{h['index']}", {"opacity": 0, "y": 20}, {"opacity": 1, "y": 0, "ease": "back.out(2)"}, 0.6 + hours.index(h) * step, 0.3))
    if hours:
        prev = hours[0]["index"] * 30 - 60
        day = lambda ix: 3 <= ix <= 9  # Mão → Dậu: ban ngày
        fx.append((f"#{p}hand", {"rotation": prev, "svgOrigin": f"{C} {C}"}, {"rotation": prev, "ease": "none"}, 0, 0.01))
        cur_day = day(hours[0]["index"])
        fx.append((f"#{p}sun", {"opacity": 1 if cur_day else 0}, {"opacity": 1 if cur_day else 0}, 0, 0.01))
        fx.append((f"#{p}moon", {"opacity": 0 if cur_day else 1}, {"opacity": 0 if cur_day else 1}, 0, 0.01))
        for k, h in enumerate(hours):
            ix, cur = h["index"], h["index"] * 30
            t = 0.3 + k * step
            fx.append((f"#{p}hand", {"rotation": prev, "svgOrigin": f"{C} {C}"}, {"rotation": cur, "ease": "power2.inOut", "immediateRender": False}, t, 0.3))
            fx.append((f"#{p}pg{ix}", {"opacity": 0, "scale": 0.7, "transformOrigin": "50% 50%" if tem else "50% 100%"},
                       {"opacity": 1, "scale": 1.12 if tem else 1.08, "ease": "back.out(2.2)"}, t + 0.3, 0.35))
            fx.append((f"#{p}lb{ix}", {"fill": "#9a8a76"}, {"fill": "#7e1d1d", "immediateRender": False}, t + 0.3, 0.15))
            if k and day(ix) != cur_day:
                cur_day = day(ix)
                fx.append((f"#{p}sun", {"opacity": 0 if cur_day else 1}, {"opacity": 1 if cur_day else 0, "immediateRender": False}, t, 0.3))
                fx.append((f"#{p}moon", {"opacity": 1 if cur_day else 0}, {"opacity": 0 if cur_day else 1, "immediateRender": False}, t, 0.3))
            prev = cur
    return out


def scene_html(i, sc, d):
    """HTML của một cảnh + danh sách hiệu ứng (selector, kiểu, thời điểm trong cảnh, thông số)."""
    ln, kind, dur = sc["line"], sc["line"]["scene"], sc["dur"]
    if kind in ("do", "avoid"):
        d = R.the_ngay(d, ln)  # thẻ ghi đúng các việc được đọc
    p = f"s{i}"
    fx = []  # (selector, from_vars, to_vars, at, duration)
    pop = lambda sel, at=0.0, s0=0.9: fx.append((sel, {"opacity": 0, "scale": s0}, {"opacity": 1, "scale": 1, "ease": "back.out(1.6)"}, at, 0.5))
    slide = lambda sel, at, dx=60: fx.append((sel, {"opacity": 0, "x": dx}, {"opacity": 1, "x": 0, "ease": "power2.out"}, at, 0.35))
    out = ""
    if MOI and kind == "title":
        return title_moi(p, ln, d, dur, fx), fx
    if MOI and kind == "hours":
        return hours_moi(p, d, dur, fx), fx
    if MOI and kind in ("do", "avoid"):
        v = os.environ.get("MAU_LIST", "cuon")
        fn = {"tre": list_tre, "sonmai": list_sonmai, "giaydo": list_giaydo}.get(v, list_moi)
        return fn(p, kind == "do", d, dur, fx), fx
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
        # 31/12/2026: mẫu C người dùng chọn: la bàn web rút gọn (la_ban.face_gon), ô hướng có Hỷ Thần / Tài Thần tô xanh, không mũi tên. Đáy thẻ phải nằm trên phụ đề (SUB_Y 1210, 2 dòng ≈ đỉnh 1140).
        import la_ban as LB
        hy, tai = LB.ten_huong(d["hyThan"]), LB.ten_huong(d["taiThan"])
        dirs = {hy: ("Hỷ · Tài" if hy == tai else "Hỷ Thần", True)}
        if tai != hy:
            dirs[tai] = ("Tài Thần", True)
        DSZ = 580
        svg = (f'<svg id="{p}lb" data-bo-qua="1" width="{DSZ}" height="{DSZ}" viewBox="0 0 400 400" style="position:absolute;left:{(860 - DSZ) // 2}px;top:96px">'
               f'<style>{LB.css_scoped("#" + p + "lb")}</style>{LB.face_gon(dirs)}</svg>')
        fx.append((f"#{p}lb", {"opacity": 0, "scale": 0.85}, {"opacity": 1, "scale": 1, "ease": "back.out(1.4)"}, 0.2, 0.5))
        legend = "".join(f'<div class="b" style="display:flex;align-items:center;gap:18px;font-size:42px;color:{c};margin-left:150px;margin-top:{10 if k else 0}px">'
                         f'<span style="width:36px;height:36px;border-radius:50%;background:{c}"></span>{lb}: {E(d[key])}</div>'
                         for k, (key, lb, c) in enumerate((("hyThan", "Hỷ Thần", "#c8961e"), ("taiThan", "Tài Thần", "#b71c1c"))))
        inner = (f'<div class="serif ctitle" style="font-size:56px;margin-top:26px">Hướng xuất hành</div>{svg}'
                 f'<div style="position:absolute;top:{96 + DSZ + 14}px;left:0;width:100%">{legend}</div>')
        H = 96 + DSZ + 14 + 112 + 30
        out = card(CX, 290 + H / 2, 860, H, inner, cid=f"{p}c")
        fx.append((f"#{p}c", {"opacity": 0}, {"opacity": 1}, 0, 0.3))
    elif kind == "xung":
        chi = d["dayCanChi"].split()[-1]
        x = R.CHI12[(R.CHI12.index(chi) + 6) % 12]
        tem = tem_src(CG_KEYS[R.CHI12.index(x)]) if MOI else None
        if tem:  # tem đồng con giáp bị xung trong vòng đỏ
            inner = ('<div class="serif ctitle" style="font-size:56px;margin-top:44px;line-height:76px">Tuổi xung hôm nay</div>'
                     f'<div style="margin:24px auto 0;width:300px;height:300px;border-radius:50%;border:6px solid #b71c1c;padding:8px;background:#2a1a12">'
                     f'<img id="{p}tem" src="{tem}" style="width:100%;height:100%;border-radius:50%;display:block"></div>'
                     f'<div class="serif" style="text-align:center;font-size:72px;line-height:90px;color:#b71c1c;margin-top:14px">Tuổi {E(x)}</div>'
                     f'<div style="text-align:center;font-size:38px;line-height:50px;color:#6e625a;margin-top:6px">Ngày {E(d["dayCanChi"])}</div>')
            ch = 44 + 76 + 24 + 300 + 14 + 90 + 6 + 50 + 44
        else:
            inner = ('<div class="serif ctitle" style="font-size:56px;margin-top:44px">Tuổi xung hôm nay</div>'
                     f'<div style="margin:30px auto 0;width:300px;height:300px;border-radius:50%;background:#fbe9e7;border:6px solid #b71c1c;'
                     f'display:flex;align-items:center;justify-content:center"><span class="serif" style="font-size:120px;color:#b71c1c">{E(x)}</span></div>'
                     f'<div style="text-align:center;font-size:38px;color:#6e625a;margin-top:30px">Ngày {E(d["dayCanChi"])}</div>')
            ch = 560
        rings = ""
        if MOI:  # vòng sóng nằm sau chữ, chỉ lan trong khoảng trống quanh ô tròn
            for k in range(3):
                rings += (f'<div class="ring" id="{p}rg{k}" style="position:absolute;left:260px;top:{144 if tem else 149}px;width:300px;height:300px;'
                          f'border-radius:50%;border:6px solid #b71c1c;opacity:0"></div>')
                fx.append((f"#{p}rg{k}", {"scale": 1, "opacity": 0.7}, {"scale": 1.16 if tem else 1.28, "opacity": 0, "ease": "power1.out"}, 0.5 + k * 0.7, 1.0))
        body_ = rings + f'<div style="position:relative;z-index:1">{inner}</div>'
        out = art_frame(f"{p}c", CX, 800, 820, ch, body_) if tem else card(CX, 800, 820, ch, body_, warm=True, cid=f"{p}c")
        if tem:
            fx.append((f"#{p}tem", {"scale": 0.6, "rotation": -40, "opacity": 0}, {"scale": 1, "rotation": 0, "opacity": 1, "ease": "back.out(1.8)"}, 0.25, 0.6))
        pop(f"#{p}c", 0, 0.85)
    elif kind == "cta":
        inner = ('<div style="text-align:center;margin-top:60px"><img src="favicon.png" style="width:170px;height:170px"></div>'
                 '<div class="serif ctitle" style="font-size:104px;line-height:130px">linhco.vn</div>'
                 '<div class="b" style="text-align:center;font-size:50px;margin-top:16px">Lịch âm · Tử vi · Giải mộng</div>'
                 '<div style="text-align:center;font-size:42px;color:#6e625a;margin-top:24px">Lịch âm, giờ tốt mỗi ngày</div>'
                 f'<div class="b" id="{p}fl" style="text-align:center;font-size:42px;color:#7e1d1d;margin-top:18px">Đăng ký kênh để xem lịch mỗi ngày!</div>')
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
    global PROJ
    PROJ = proj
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
        # Không in nhãn "ảnh AI" lên hình: khai báo AI bằng công tắc lúc đăng (TikTok, YouTube).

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
        # y là TÂM phụ đề. Cảnh mở đầu hạ xuống 1215 (đáy 3 dòng ≈1340, trên băng đáy 1440) để câu hỏi chữ to có chỗ.
        y = 1100 if kind == "story" else ((1215 if MOI else 1130) if kind == "title" else R.SUB_Y)
        acc = 0.0
        # Giờ đọc thật của từng chữ (CHU_KHOP=1, đo bằng Whisper trong tts.py): [[tỉ lệ ký tự, giây], ...]
        pts = sc.get("words") if MOI else None
        gtot = sum(len(w) + 1 for w in sc["line"]["sub"].split()) or 1
        gw = 0
        khop = (lambda f, pts=pts, v0=sc["voice_at"]: v0 + float(np.interp(f, [q[0] for q in pts], [q[1] for q in pts]))) if pts else None
        pstart, run_ = [], 0
        for part in parts:
            pstart.append(run_ / gtot)
            run_ += sum(len(w) + 1 for w in part.split())
        for j, part in enumerate(parts):
            a = sc["start"] + R.LEAD + acc if j else t0
            acc += len(part) / tot * vd
            b = sc["start"] + dur - (0 if last else 0.22) if j == len(parts) - 1 else sc["start"] + R.LEAD + acc
            if khop:  # đoạn phụ đề đổi đúng lúc giọng đọc sang đoạn mới
                if j:
                    a = max(sc["start"], khop(pstart[j]) - 0.12)
                if j < len(parts) - 1:
                    b = max(a + 0.3, khop(pstart[j + 1]) - 0.12)
            sid = f"s{i}u{j}"
            size = 56 if kind == "story" else 54
            lines = R.balanced(_meas(), part, R.font("bold", size), 820 if kind == "story" else 800)
            if MOI:  # chữ đang đọc sáng lên và nảy nhẹ (ước theo số ký tự), giống render.py
                ws = part.split()
                c0 = sc["start"] + R.LEAD + (acc - len(part) / tot * vd)
                cd = len(part) / tot * vd
                totc, run, kw, rows = sum(len(w) + 1 for w in ws), 0, 0, []
                for line in lines:
                    spans = []
                    for wd in line.split():
                        t_on = max(a, khop(gw / gtot) if khop else c0 + cd * run / totc)
                        gw += len(wd) + 1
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
    if os.environ.get("KIEM_TRA_DE", "1") != "0":  # chữ bị đè → dừng, không dựng video
        chk = subprocess.run(["node", os.path.join(HERE, "kiem_tra_de.mjs"), proj, "0.1"], env={**os.environ, "HF_HOME": HF_HOME})
        if chk.returncode:
            sys.exit("Dừng: có chữ bị đè (xem danh sách ở trên).")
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
