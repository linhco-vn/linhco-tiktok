"""Tạo video TikTok lịch ngày mai từ đầu đến cuối.

Dùng: python build.py [YYYY-MM-DD] [--silent]
Kết quả ở thư mục out/: linhco-YYYY-MM-DD.mp4, kich-ban.txt (kịch bản + mô tả để đăng), script.json.
"""
import datetime as dt
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("OUT_DIR", os.path.join(HERE, "out"))


def run(cmd, **kw):
    print("$", " ".join(cmd), file=sys.stderr)
    subprocess.run(cmd, check=True, **kw)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    silent = "--silent" in sys.argv
    os.makedirs(OUT, exist_ok=True)
    script_json = os.path.join(OUT, "script.json")
    topic = sys.argv[sys.argv.index("--topic") + 1] if "--topic" in sys.argv else None
    if topic:
        with open(script_json, "w", encoding="utf-8") as f:
            run([sys.executable, os.path.join(HERE, "script.py"), "--topic", topic], stdout=f)
    else:
        day_json = os.path.join(OUT, "day.json")
        with open(day_json, "w", encoding="utf-8") as f:
            run(["node", "--experimental-strip-types", os.path.join(HERE, "day.mjs")] + args[:1], stdout=f)
        # Dữ liệu hôm qua: để câu hỏi mở đầu hôm nay không trùng hôm qua (script.hoi_hom_qua).
        try:
            hom_nay = json.load(open(day_json, encoding="utf-8"))["solar"]
            hq = (dt.date(hom_nay["year"], hom_nay["month"], hom_nay["day"]) - dt.timedelta(days=1)).isoformat()
            hq_json = os.path.join(OUT, "hom-qua.json")
            with open(hq_json, "w", encoding="utf-8") as f:
                run(["node", "--experimental-strip-types", os.path.join(HERE, "day.mjs"), hq], stdout=f)
            os.environ["HOM_QUA"] = hq_json
        except Exception as e:
            print("Không lấy được dữ liệu hôm qua:", e, file=sys.stderr)
        # Dữ liệu 14 ngày tới: nói tránh việc gì thì chỉ luôn ngày gần nhất hợp việc đó (script.ngay_thay).
        try:
            h0 = dt.date(hom_nay["year"], hom_nay["month"], hom_nay["day"])
            toi = []
            for k in range(1, 15):
                r = subprocess.run(["node", "--experimental-strip-types", os.path.join(HERE, "day.mjs"), (h0 + dt.timedelta(days=k)).isoformat()],
                                   capture_output=True, text=True, encoding="utf-8", check=True)
                toi.append(json.loads(r.stdout))
            nt_json = os.path.join(OUT, "ngay-toi.json")
            json.dump(toi, open(nt_json, "w", encoding="utf-8"), ensure_ascii=False)
            os.environ["NGAY_TOI"] = nt_json
        except Exception as e:
            print("Không lấy được dữ liệu 14 ngày tới:", e, file=sys.stderr)
        le = "--le" in sys.argv  # video ngày lễ: kịch bản stories/dac-biet-*.txt, ảnh assets/le/
        tt = "--tt" in sys.argv  # bản TikTok riêng: khối '### TIKTOK: <ngày>' trong stories/*.txt
        with open(script_json, "w", encoding="utf-8") as f:
            r = subprocess.run([sys.executable, os.path.join(HERE, "script.py"), day_json] + (["--le"] if le else []) + (["--tt"] if tt else []), stdout=f)
        if (le or tt) and r.returncode == 3:
            print("Ngày này không có " + ("video lễ" if le else "bản TikTok riêng") + " – bỏ qua", file=sys.stderr)
            return
        r.check_returncode()
    script = json.load(open(script_json, encoding="utf-8"))
    iso = script["day"]["iso"]
    name = ("le-" if script["day"].get("le") else "tt-" if "--tt" in sys.argv else "") + iso
    special = os.path.join(HERE, "special_days.txt")
    if not script["day"].get("le") and os.path.exists(special) and iso in open(special, encoding="utf-8").read().split():
        print(f"{iso} là ngày đặc biệt, video làm riêng – bỏ qua", file=sys.stderr)
        return

    voice_dir = os.path.join(OUT, "voice")
    run([sys.executable, os.path.join(HERE, "tts.py"), script_json, voice_dir] + (["--silent"] if silent else []))
    video = os.path.join(OUT, "video.mp4")
    # RENDERER=hf: dựng hình bằng HyperFrames (render_hf.py, mẫu mới). Chỉ dùng cho video lịch hằng ngày;
    # video chủ đề / ngày lễ vẫn dùng render.py. HyperFrames lỗi (kể cả bị chặn vì chữ đè) → tự dựng lại bằng
    # render.py và ghi tệp du-phong.txt để thư báo là bản dự phòng.
    timing = os.path.join(voice_dir, "timing.json")
    flag = os.path.join(OUT, "du-phong.txt")
    if os.path.exists(flag):
        os.remove(flag)
    if os.environ.get("RENDERER") == "hf" and not topic and not script["day"].get("le"):
        try:
            run([sys.executable, os.path.join(HERE, "render_hf.py"), script_json, timing, video],
                env={**os.environ, "HIEU_UNG": "moi"}, timeout=1500)
        except Exception as e:
            print(f"::warning::HyperFrames lỗi ({e}), dựng lại bằng bản cũ", file=sys.stderr)
            with open(flag, "w", encoding="utf-8") as f:
                f.write(str(e))
            run([sys.executable, os.path.join(HERE, "render.py"), script_json, timing, video])
    else:
        run([sys.executable, os.path.join(HERE, "render.py"), script_json, timing, video])
    plan = json.load(open(os.path.join(OUT, "video.plan.json")))
    total = plan["total"]
    music = os.path.join(OUT, "music.wav")
    seed = sum(ord(c) * (i + 1) for i, c in enumerate(iso)) % 100000
    run([sys.executable, os.path.join(HERE, "music.py"), f"{total:.2f}", music, str(seed)])

    # Ghép giọng đọc đúng mốc từng cảnh, nhạc tự nhỏ đi khi có giọng, chuẩn âm lượng TikTok.
    inputs, parts = [], []
    for i, sc in enumerate(plan["scenes"]):
        inputs += ["-i", sc["file"]]
        ms = int(sc["voice_at"] * 1000)
        parts.append(f"[{i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    n = len(plan["scenes"])
    filt = ";".join(parts + [
        "".join(f"[v{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={total:.2f}[voice]",
        f"[{n + 1}:a]aresample=48000,volume=0.30[m]",
        "[voice]asplit=2[vo][sc]",
        "[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md]",
        "[vo][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]",
    ])
    final = os.path.join(OUT, f"linhco-{name}.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-i", video] + inputs + ["-i", music, "-filter_complex", filt,
         "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-t", f"{total:.2f}", "-movflags", "+faststart", final])

    # Gmail chỉ nhận tệp đính kèm dưới 25 MB: video dài nhiều ảnh chi tiết thì nén lại theo bitrate.
    limit = 22 * 1024 * 1024
    if os.path.getsize(final) > limit:
        kbps = int(limit * 8 / 1000 / total) - 220
        tmp = final + ".nen.mp4"
        run(["ffmpeg", "-v", "error", "-y", "-i", final, "-c:v", "libx264", "-preset", "veryfast", "-b:v", f"{kbps}k",
             "-maxrate", f"{int(kbps * 1.3)}k", "-bufsize", f"{kbps * 2}k", "-pix_fmt", "yuv420p", "-c:a", "copy",
             "-movflags", "+faststart", tmp])
        os.replace(tmp, final)
        print(f"Đã nén còn {os.path.getsize(final) / 1e6:.1f} MB", file=sys.stderr)

    with open(os.path.join(OUT, "kich-ban.txt"), "w", encoding="utf-8") as f:
        # Thư chỉ để đăng TikTok (YouTube, Facebook, Instagram, Threads đã tự đăng): mô tả TikTok lên đầu cho dễ chép.
        f.write("========== MÔ TẢ TIKTOK (chép nguyên khối) ==========\n\n" + script["caption"] + "\n")
        f.write("\nKhi đăng: bật nhãn \"Nội dung do AI tạo\" (giọng đọc do AI tạo).\n")
        f.write("\n---\n" + (f"Video chủ đề {topic}: {script['title']}" if topic else (f"Video ngày lễ {iso}: {script['title']}" if script["day"].get("le") else f"Video lịch ngày {iso}")) + "\nLời đọc (để soát số liệu):\n")
        for ln in script["lines"]:
            f.write(f"- {ln['sub']}\n")
    print(final)


if __name__ == "__main__":
    main()
