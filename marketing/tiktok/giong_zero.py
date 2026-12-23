"""So giọng ZeroTTS với giọng VieNeu "Mai Anh" đang dùng (chỉ để nghe thử, không dùng trong video).
Dùng: python giong_zero.py vieneu|zero out_dir
  vieneu → 00-vieneu-mai-anh.mp3 (mốc so sánh)
  zero   → 01-zero-<giọng>.mp3 cho 8 giọng có sẵn của ZeroTTS (MIT).
Cùng một đoạn lời với giong_thu.py, các câu cách nhau 0,4 giây, giãn 0.93 như video hằng ngày."""
import os
import subprocess
import sys

import numpy as np

from giong_thu import CAU
from tts import trim, write_wav

TEMPO = 0.93
ZERO = ["maichi", "baotrang", "kimoanh", "hamy", "giahuy", "huuduc", "quangminh", "tiendat"]


def ghi(out, name, parts, sr):
    gap = np.zeros(int(0.4 * sr), np.float32)
    seq = []
    for a in parts:
        seq += [trim(np.asarray(a, dtype=np.float32).reshape(-1), sr), gap]
    wav = os.path.join(out, name + ".wav")
    write_wav(wav, np.concatenate(seq), sr)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-filter:a", f"atempo={TEMPO}",
                    "-b:a", "128k", os.path.join(out, name + ".mp3")], check=True)
    os.remove(wav)
    print("ok", name, file=sys.stderr)


def main():
    may, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    if may == "vieneu":
        from vieneu import Vieneu
        tts = Vieneu()
        ghi(out, "00-vieneu-mai-anh", [tts.infer(c, voice="Mai Anh") for c in CAU], tts.sample_rate)
        return
    from zerotts import ZeroTTS
    tts = ZeroTTS.from_pretrained("zeroweight-ai/ZeroTTS")
    co = set(tts.list_voices())
    print("Giọng ZeroTTS:", ", ".join(sorted(co)), file=sys.stderr)
    for i, v in enumerate([v for v in ZERO if v in co], 1):
        try:
            ghi(out, f"{i:02d}-zero-{v}", [tts.synthesize(c, voice=v) for c in CAU], tts.sample_rate)
        except Exception as e:
            print("LỖI", v, e, file=sys.stderr)


if __name__ == "__main__":
    main()
