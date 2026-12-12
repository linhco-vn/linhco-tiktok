"""Tạo các mẫu giọng đọc để nghe thử (không dùng trong video).
Dùng: python giong_thu.py out_dir → out_dir/01-....mp3, 02-....mp3 …
Mỗi mẫu đọc cùng một đoạn lời, các câu cách nhau 0,4 giây như trong video."""
import os
import subprocess
import sys

import numpy as np

from tts import trim, write_wav

HERE = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(HERE, "assets", "giong")
CAU = [
    "Tối mười chín tháng mười hai năm một nghìn chín trăm bốn mươi sáu, Hà Nội vẫn lên đèn như mọi ngày.",
    "Ngày hai mươi lăm tháng mười hai hằng năm là lễ Giáng sinh, một ngày lễ quan trọng của Kitô giáo.",
    "Là bữa cơm ấm áp bên cha mẹ.",
    "linh cơ chấm vê en kính chúc bạn và gia đình một năm mới bình an, mạnh khỏe.",
]
# (tên tệp, cách đọc, tốc độ)
MAU = [
    ("01-doan-0-6-toc-do-goc", {"ref_audio": os.path.join(G, "nam.wav")}, 1.0),
    ("02-doan-0-6-cham-0.85", {"ref_audio": os.path.join(G, "nam.wav")}, 0.85),
    ("03-doan-0-6-cham-0.75", {"ref_audio": os.path.join(G, "nam.wav")}, 0.75),
    ("04-doan-13-19-cham-0.85", {"ref_audio": os.path.join(G, "thu", "doan-13-19.wav")}, 0.85),
    ("05-doan-20-26-cham-0.85", {"ref_audio": os.path.join(G, "thu", "doan-20-26.wav")}, 0.85),
    ("06-thien-minh", {"voice": "Thiện Minh"}, 0.93),
    ("07-adam-bua", {"voice": "Adam bựa"}, 0.93),
]


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    from vieneu import Vieneu
    tts = Vieneu()
    ten = {str(v[0] if isinstance(v, (list, tuple)) else v): (v[1] if isinstance(v, (list, tuple)) else v)
           for v in tts.list_preset_voices()}
    print("Giọng có sẵn:", ", ".join(ten), file=sys.stderr)
    for name, cach, tempo in MAU:
        try:
            kw = dict(cach)
            if "ref_audio" in kw:
                kw["denoise"] = True
            else:  # tên hiển thị có thể kèm mô tả, vd "⭐ Thiện Minh — Nam · Bắc"
                hit = [k for k in ten if kw["voice"] in k]
                if hit and kw["voice"] not in ten:
                    kw["voice"] = ten[hit[0]]
            sr = tts.sample_rate
            gap = np.zeros(int(0.4 * sr), np.float32)
            parts = []
            for c in CAU:
                a = trim(np.asarray(tts.infer(c, **kw), dtype=np.float32).reshape(-1), sr)
                parts += [a, gap]
            wav = os.path.join(out, name + ".wav")
            write_wav(wav, np.concatenate(parts), sr)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-filter:a", f"atempo={tempo}",
                            "-b:a", "128k", os.path.join(out, name + ".mp3")], check=True)
            os.remove(wav)
            print("ok", name, file=sys.stderr)
        except Exception as e:
            print("LỖI", name, e, file=sys.stderr)


if __name__ == "__main__":
    main()
