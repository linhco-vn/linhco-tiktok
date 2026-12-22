"""Video hướng dẫn có nhân vật dẫn chuyện Mèo Thần Tài (cách 1: ảnh 3D tĩnh + chuyển động bằng mã).

Dùng: python meo_video.py meo/<kịch bản>.json [--silent] [--still giây ...]
  --silent: không gọi TTS (thử hình trên máy), --still: chỉ xuất vài khung hình JPG để xem.
Kết quả ở OUT_DIR (mặc định out/): <id>.mp4 và kich-ban.txt (lời đọc + mô tả để tự đăng).

Nhân vật: assets/meo/tu-the-N.png (Codex vẽ, tách nền bằng tach_nen_meo.py). Mèo nhún theo độ to của giọng đọc,
đổi tư thế theo từng câu; thẻ nội dung từng bước trượt vào, từng dòng hiện dần. Dùng lại phông, phụ đề, băng đáy,
nhạc nền và cách ghép tiếng của video hằng ngày (render.py, music.py, build.py). Không vẽ ảnh Cloudflare.
"""
import json
import math
import os
import subprocess
import sys
import wave
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import render as R  # noqa: E402
from script import say  # noqa: E402

W, H, FPS, CX = R.W, R.H, R.FPS, R.CX
OUT = os.environ.get("OUT_DIR", os.path.join(HERE, "out"))
LEAD, GAP = 0.3, 0.45
RED, INK, GOLD = (168, 30, 30), (52, 36, 28), (196, 146, 52)
GREEN, BAD = (30, 123, 52), (183, 28, 28)
CAT_FEET = 1195          # chân mèo ngay trên phụ đề (SUB_Y 1210)
CAT_H, CAT_H_BIG = 430, 540
CARD_TOP = 315


# ——— Nền kem ấm, tia sáng vàng xoay chậm, đồng xu lấp lánh ———
@lru_cache(maxsize=1)
def nen():
    y = np.linspace(0, 1, H)[:, None, None]
    top, bot = np.array([253, 245, 228]), np.array([242, 214, 170])
    g = (top + (bot - top) * y).repeat(W, 1)
    x = np.linspace(0, 1, W)[None, :, None]
    r = np.hypot((x - CX / W) * 1.1, (y - 0.5))
    g = g * (1.03 - 0.10 * np.clip(r, 0, 1))
    return Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)).convert("RGBA")


@lru_cache(maxsize=1)
def tia():
    s = 1500
    lay = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    c = s / 2
    for k in range(16):
        a0 = math.radians(k * 22.5)
        a1 = a0 + math.radians(9)
        d.polygon([(c, c), (c + s * math.cos(a0), c + s * math.sin(a0)), (c + s * math.cos(a1), c + s * math.sin(a1))],
                  fill=(255, 226, 150, 46))
    m = Image.new("L", (s, s), 0)
    ImageDraw.Draw(m).ellipse((s * 0.12, s * 0.12, s * 0.88, s * 0.88), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(120))
    lay.putalpha(Image.fromarray((np.asarray(lay.getchannel("A")) * (np.asarray(m) / 255)).astype(np.uint8)))
    return lay


rng = np.random.default_rng(11)
XU = [(rng.uniform(40, W - 40), rng.uniform(0, H), rng.uniform(5, 11), rng.uniform(25, 55), rng.uniform(0, 6.28)) for _ in range(26)]


def background(t, cy):
    im = nen().copy()
    r = tia().rotate(t * 6, resample=Image.BICUBIC)
    im.alpha_composite(r, (int(CX - r.width / 2), int(cy - r.height / 2)))
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    for x0, y0, rr, sp, ph in XU:
        y = (y0 + t * sp) % (H + 40) - 20
        x = x0 + math.sin(t * 0.7 + ph) * 14
        w = abs(math.cos(t * 1.6 + ph)) * rr + 1.5  # đồng xu xoay: bề ngang co giãn
        d.ellipse((x - w, y - rr, x + w, y + rr), fill=(226, 172, 58, 150), outline=(250, 214, 120, 200))
    im.alpha_composite(lay.filter(ImageFilter.GaussianBlur(0.8)))
    return im


@lru_cache(maxsize=2)
def header(sub):
    lay = Image.new("RGBA", (W, 150), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    icon = Image.open(os.path.join(HERE, "../../web/public/favicon.png")).convert("RGBA").resize((64, 64), Image.LANCZOS)
    f, fs = R.font("serif", 46), R.font("semi", 30)
    label, sub = "linhco.vn", "  ·  " + sub
    total = 80 + R.tw(d, label, f) + R.tw(d, sub, fs)
    x = CX - total / 2
    lay.alpha_composite(icon, (int(x), 33))
    d.text((x + 80, 28), label, font=f, fill=RED)
    d.text((x + 80 + R.tw(d, label, f), 44), sub, font=fs, fill=INK)
    return lay


# ——— Thẻ nội dung ———
def _mark(d, x, y, k):
    col = GREEN if k == "g" else BAD
    d.ellipse((x, y, x + 40, y + 40), fill=col)
    if k == "g":
        d.line([(x + 10, y + 21), (x + 17, y + 29), (x + 31, y + 12)], fill="white", width=5)
    else:
        d.line([(x + 12, y + 12), (x + 28, y + 28)], fill="white", width=5)
        d.line([(x + 28, y + 12), (x + 12, y + 28)], fill="white", width=5)


@lru_cache(maxsize=32)
def the_buoc(cj, nrows):
    """Thẻ một bước, chỉ vẽ nrows dòng đầu (để các dòng hiện dần)."""
    c = json.loads(cj)
    tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    w = 840
    ft, fr, fp = R.font("bold", 50), R.font("semi", 44), R.font("bold", 32)
    tl = R.wrap(tmp, c["title"], ft, w - 80)
    rows = c.get("rows", [])
    h = 26 + 52 + 16 + len(tl) * 62 + 8 + len(rows) * 64 + 22
    lay = R.card(w, h, fill=(255, 252, 245), border=GOLD)
    d = ImageDraw.Draw(lay)
    ox, oy = 30, 30
    pill = f"BƯỚC {c['step']}/6"
    pw = R.tw(d, pill, fp) + 50
    d.rounded_rectangle((ox + w / 2 - pw / 2, oy + 26, ox + w / 2 + pw / 2, oy + 78), 26, fill=RED)
    R.ctext(d, oy + 33, pill, fp, (255, 244, 220), ox + w / 2)
    y = oy + 26 + 52 + 16
    for t in tl:
        R.ctext(d, y, t, ft, INK, ox + w / 2)
        y += 62
    y += 8
    for r in rows[:nrows]:
        k = r.get("k", "")
        tw_ = R.tw(d, r["t"], fr) + (56 if k else 0)
        x = ox + w / 2 - tw_ / 2
        if k:
            _mark(d, x, y + 6, k)
            x += 56
        d.text((x, y), r["t"], font=fr, fill=(BAD if k == "b" else GREEN if k == "g" else INK))
        y += 64
    return lay


@lru_cache(maxsize=4)
def the_lon(cj):
    c = json.loads(cj)
    tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    fb, fs = R.font("serif", 74), R.font("bold", 42)
    w = min(840, int(max(R.tw(tmp, c["big"], fb), R.tw(tmp, c["small"], fs))) + 90)
    lay = R.card(w, 200, fill=(255, 252, 245), border=GOLD)
    d = ImageDraw.Draw(lay)
    R.ctext(d, 30 + 26, c["big"], fb, RED, 30 + w / 2)
    R.ctext(d, 30 + 128, c["small"], fs, INK, 30 + w / 2)
    return lay


# ——— Mèo ———
@lru_cache(maxsize=16)
def sprite(pose, h):
    p = os.path.join(HERE, "assets", "meo", f"tu-the-{pose}.png")
    if not os.path.exists(p):  # thiếu tư thế: dùng tư thế 1, không dừng video
        print(f"::warning::Thiếu {p}, dùng tư thế 1", file=sys.stderr)
        p = os.path.join(HERE, "assets", "meo", "tu-the-1.png")
    im = Image.open(p).convert("RGBA")
    return im.resize((int(im.width * h / im.height), h), Image.LANCZOS)


@lru_cache(maxsize=1)
def bong():
    lay = Image.new("RGBA", (420, 80), (0, 0, 0, 0))
    ImageDraw.Draw(lay).ellipse((30, 20, 390, 60), fill=(120, 70, 30, 70))
    return lay.filter(ImageFilter.GaussianBlur(10))


def ve_meo(base, pose, h, env, t, pop):
    """env 0..1: độ to giọng đọc lúc này; pop 0..1: vừa đổi tư thế (bật lên)."""
    sp = sprite(pose, h)
    sy = 1 + 0.045 * env + 0.008 * math.sin(t * 2.4)
    sx = 1 - 0.015 * env
    s = R.back(pop) if pop < 1 else 1.0
    s = 0.82 + 0.18 * s
    w2, h2 = max(1, int(sp.width * sx * s)), max(1, int(sp.height * sy * s))
    im = sp.resize((w2, h2), Image.BICUBIC)
    ang = 2.2 * math.sin(t * 1.3) + 1.5 * env * math.sin(t * 9)
    im = im.rotate(ang, resample=Image.BICUBIC, expand=True, center=(w2 / 2, h2))
    b = bong()
    base.alpha_composite(b, (int(CX - b.width / 2), CAT_FEET - 42))
    bob = int(-14 * env)
    base.alpha_composite(im, (int(CX - im.width / 2), int(CAT_FEET + bob - im.height + 8)))


# ——— Âm lượng giọng đọc theo từng khung hình ———
def envelope(path):
    with wave.open(path, "rb") as w:
        sr, n = w.getframerate(), w.getnframes()
        a = np.frombuffer(w.readframes(n), dtype="<i2").astype(np.float32) / 32768
        if w.getnchannels() > 1:
            a = a.reshape(-1, w.getnchannels()).mean(1)
    hop = sr // FPS
    k = max(1, len(a) // hop)
    rms = np.sqrt(np.mean(a[: k * hop].reshape(k, hop) ** 2, axis=1)) if len(a) >= hop else np.zeros(1)
    if rms.max() > 0:
        rms = np.clip(rms / (np.percentile(rms, 95) + 1e-6), 0, 1)
    out, v = [], 0.0
    for x in rms:  # lên nhanh, xuống chậm cho đỡ giật
        v = x if x > v else v * 0.75 + x * 0.25
        out.append(float(v))
    return out


def plan(script, timing):
    t, out = 0.0, []
    prev = None
    for ln, tm in zip(script["lines"], timing["lines"]):
        dur = max(2.6, LEAD + tm["dur"] + GAP)
        cj = json.dumps(ln["card"], ensure_ascii=False, sort_keys=True)
        card_start = out[-1]["card_start"] if prev == cj else t
        out.append({"line": ln, "start": round(t, 3), "dur": round(dur, 3), "voice_at": round(t + LEAD, 3), "file": tm["file"],
                    "cj": cj, "card_start": card_start, "env": envelope(tm["file"])})
        prev = cj
        t += dur
    return out, t + 0.8


def frame(script, scenes, t):
    i = max(k for k, sc in enumerate(scenes) if sc["start"] <= t or k == 0)
    sc = scenes[i]
    ln, tl = sc["line"], t - sc["start"]
    kind = ln.get("kind", "step")
    big = kind in ("hook", "cta")
    base = background(t, CAT_FEET - (CAT_H_BIG if big else CAT_H) * 0.55)
    base.alpha_composite(header(script.get("group", "Tử vi")), (0, 150))
    # thẻ
    u = t - sc["card_start"]
    a = R.ease(u / 0.35)
    if i + 1 < len(scenes) and scenes[i + 1]["cj"] != sc["cj"]:
        a = min(a, R.ease((sc["dur"] - tl) / 0.25))
    if big:
        lay = the_lon(sc["cj"])
        R.paste(base, lay, CX, CARD_TOP + 20 + lay.height / 2 - 40 * (1 - a), a, 0.9 + 0.1 * R.back(min(1, u / 0.45)))
    else:
        nrows = len(ln["card"].get("rows", []))
        shown = sum(1 for r in range(nrows) if u >= 0.55 + r * 0.6)
        lay = the_buoc(sc["cj"], shown)
        R.paste(base, lay, CX, CARD_TOP + lay.height / 2 - 60 * (1 - a), a)
    # mèo: đổi tư thế thì bật lên, nhún theo giọng
    vi = int((t - sc["voice_at"]) * FPS)
    env = sc["env"][vi] if 0 <= vi < len(sc["env"]) else 0.0
    changed = i == 0 or scenes[i - 1]["line"]["pose"] != ln["pose"] or (big != (scenes[i - 1]["line"].get("kind") in ("hook", "cta")))
    pop = min(1.0, tl / 0.4) if changed else 1.0
    ve_meo(base, ln["pose"], CAT_H_BIG if big else CAT_H, env, t, pop)
    # phụ đề
    parts = R.chunks(ln["sub"], 9)
    vd = max(0.5, sc["dur"] - LEAD - GAP)
    tot = sum(len(p) for p in parts)
    acc, j = 0.0, 0
    for j, p in enumerate(parts):
        acc += len(p) / tot * vd
        if tl - LEAD < acc:
            break
    sub = R.subtitle_img(parts[j], False)
    last = i == len(scenes) - 1
    fade = 1.0 if last else R.ease((sc["dur"] - tl) / 0.2)
    sa = min(R.ease((tl - LEAD + 0.1) / 0.2), fade)
    if sa > 0:
        R.paste(base, sub, CX, R.SUB_Y + sub.height / 2, sa)
    base.alpha_composite(R.bottom_band(), (0, R.BAND_Y))
    return base.convert("RGB")


def run(cmd):
    print("$", " ".join(cmd), file=sys.stderr)
    subprocess.run(cmd, check=True)


def main():
    src = sys.argv[1]
    silent = "--silent" in sys.argv
    script = json.load(open(src, encoding="utf-8"))
    for ln in script["lines"]:
        ln["tts"] = ln.get("tts") or say(ln["sub"])
    os.makedirs(OUT, exist_ok=True)
    sj = os.path.join(OUT, "script.json")
    json.dump(script, open(sj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    vdir = os.path.join(OUT, "voice")
    run([sys.executable, os.path.join(HERE, "tts.py"), sj, vdir] + (["--silent"] if silent else []))
    timing = json.load(open(os.path.join(vdir, "timing.json")))
    scenes, total = plan(script, timing)
    if "--still" in sys.argv:
        for t in [float(x) for x in sys.argv[sys.argv.index("--still") + 1:]]:
            frame(script, scenes, t).save(os.path.join(OUT, f"khung_{t:05.2f}.jpg"), quality=88)
        return
    video = os.path.join(OUT, "video.mp4")
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-pix_fmt", "yuv420p", video], stdin=subprocess.PIPE)
    for k in range(int(round(total * FPS))):
        p.stdin.write(frame(script, scenes, k / FPS).tobytes())
    p.stdin.close()
    if p.wait() != 0:
        sys.exit("ffmpeg lỗi")
    music = os.path.join(OUT, "music.wav")
    run([sys.executable, os.path.join(HERE, "music.py"), f"{total:.2f}", music, "2027"])
    # ghép giọng đúng mốc từng câu, nhạc tự nhỏ khi có giọng, chuẩn âm lượng (như build.py)
    inputs, parts = [], []
    for i, sc in enumerate(scenes):
        inputs += ["-i", sc["file"]]
        ms = int(sc["voice_at"] * 1000)
        parts.append(f"[{i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    n = len(scenes)
    filt = ";".join(parts + [
        "".join(f"[v{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={total:.2f}[voice]",
        f"[{n + 1}:a]aresample=48000,volume=0.26[m]",
        "[voice]asplit=2[vo][sc]",
        "[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md]",
        "[vo][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]",
    ])
    final = os.path.join(OUT, f"{script['id']}.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-i", video] + inputs + ["-i", music, "-filter_complex", filt,
         "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-t", f"{total:.2f}", "-movflags", "+faststart", final])
    os.remove(video)
    with open(os.path.join(OUT, "kich-ban.txt"), "w", encoding="utf-8") as f:
        f.write(f"VIDEO MÈO THẦN TÀI: {script['title']}\n\nLỜI ĐỌC:\n")
        for ln in script["lines"]:
            f.write(f"- {ln['sub']}\n")
        f.write("\n========== TIKTOK ==========\nMÔ TẢ:\n\n" + script["caption"] + "\n")
        yt = script.get("youtube")
        if yt:
            f.write("\n========== YOUTUBE SHORTS ==========\nTIÊU ĐỀ:\n" + yt["title"] + "\n\nMÔ TẢ:\n" + yt["desc"] + "\n\nTHẺ (tags):\n" + yt["tags"] + "\n")
        f.write("\nKhi đăng: bật nhãn \"Nội dung do AI tạo\" (nhân vật và giọng đọc do AI tạo).\n")
    print(final, f"{total:.1f}s")


if __name__ == "__main__":
    main()
