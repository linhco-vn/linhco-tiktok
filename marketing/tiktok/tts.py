"""Tạo giọng đọc cho từng dòng kịch bản bằng VieNeu-TTS v3 Turbo (Apache 2.0, chạy CPU).

Giọng có sẵn của VieNeu được phép dùng cho nội dung thương mại (theo trang mô hình).
Dùng: python tts.py script.json out_dir [--silent]
  --silent: không gọi TTS, tạo khoảng lặng theo độ dài chữ (để thử dựng hình cục bộ).
Ghi out_dir/line_XX.wav và out_dir/timing.json (thời lượng từng dòng, giây).
"""
import json
import os
import sys
import wave

import numpy as np

VOICE = os.environ.get("TTS_VOICE", "Mai Anh")  # Nữ · giọng Bắc · phong cách tin tức
# TTS_REF_AUDIO: đường dẫn đoạn giọng mẫu 3–8 giây → đọc bằng giọng học theo mẫu (dùng cho video ngày lễ, giọng nam).
# Không đặt biến này thì dùng giọng có sẵn VOICE như cũ.
REF = os.environ.get("TTS_REF_AUDIO", "").strip()
SR = 48_000
# Đọc chậm lại một chút cho người xem lớn tuổi (hơn nửa người xem YouTube từ 45 tuổi). 1.0 = tốc độ gốc.
TEMPO = float(os.environ.get("TTS_TEMPO", "0.87"))  # 31/12/2026: 0.93 → 0.87, chậm hơn nữa (khán giả trên 65 đông nhất)


def write_wav(path, audio, sr):
    a = np.clip(audio, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((a * 32767).astype("<i2").tobytes())


def cham_lai(path):
    """Giãn giọng đọc bằng ffmpeg atempo (giữ cao độ). Lỗi thì giữ nguyên tốc độ gốc."""
    if abs(TEMPO - 1.0) < 0.005:
        return
    import subprocess
    tmp = path + ".tmp.wav"
    try:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-filter:a", f"atempo={TEMPO}", tmp], check=True)
        os.replace(tmp, path)
    except Exception as e:
        print("Không giãn được giọng đọc:", e, file=sys.stderr)


def do_dai(path):
    with wave.open(path, "rb") as w:
        return w.getnframes() / w.getframerate()


def trim(audio, sr, thresh=0.012):
    """Cắt khoảng lặng đầu/cuối, chừa 60 ms."""
    idx = np.where(np.abs(audio) > thresh)[0]
    if len(idx) == 0:
        return audio
    pad = int(0.06 * sr)
    return audio[max(0, idx[0] - pad): min(len(audio), idx[-1] + pad)]


# CHU_KHOP=1: đo giờ đọc thật của từng chữ bằng Whisper (faster-whisper, chạy CPU) để phụ đề sáng đúng chữ đang đọc.
# Chỉ dùng cho bản thử HIEU_UNG=moi. Lỗi gì thì bỏ qua, phụ đề quay về cách ước theo số ký tự.
CHU_KHOP = os.environ.get("CHU_KHOP") == "1"
_WH = None


def khop_chu(path, text):
    """Trả [[tỉ lệ ký tự đã đọc, giây], ...] tăng dần, từ 0 tới 1; None nếu không đo được."""
    global _WH
    try:
        if _WH is None:
            from faster_whisper import WhisperModel
            _WH = WhisperModel(os.environ.get("WHISPER_MODEL", "small"), device="cpu", compute_type="int8")
        import subprocess  # tự giải mã bằng ffmpeg (bộ đọc PyAV của faster-whisper hay lệch phiên bản)
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                             capture_output=True, check=True).stdout
        segs, _ = _WH.transcribe(np.frombuffer(pcm, np.float32), language="vi", word_timestamps=True, beam_size=1, initial_prompt=text,
                                 vad_filter=False, condition_on_previous_text=False)
        ws = [w for s in segs for w in (s.words or []) if w.word.strip()]
        if len(ws) < 2:
            return None
        tot = sum(len(w.word.strip()) + 1 for w in ws)
        pts, run = [], 0
        for w in ws:
            pts.append([round(run / tot, 4), round(float(w.start), 3)])
            run += len(w.word.strip()) + 1
        pts.append([1.0, round(float(ws[-1].end), 3)])
        out = []
        for f, t in pts:  # giữ tăng dần để nội suy
            if out and (f <= out[-1][0] or t < out[-1][1]):
                continue
            out.append([f, t])
        return out if len(out) >= 2 else None
    except Exception as e:
        print("Không đo được giờ từng chữ:", e, file=sys.stderr)
        return None


def main():
    script = json.load(open(sys.argv[1], encoding="utf-8"))
    out = sys.argv[2]
    silent = "--silent" in sys.argv
    os.makedirs(out, exist_ok=True)
    tts = None
    if REF and not os.path.exists(REF):
        sys.exit(f"Không thấy giọng mẫu TTS_REF_AUDIO={REF}")
    if not silent:
        from vieneu import Vieneu
        tts = Vieneu()
        names = [v[0] if isinstance(v, (list, tuple)) else v for v in tts.list_preset_voices()]
        print("Giọng có sẵn:", ", ".join(map(str, names)), file=sys.stderr)
    timing = []
    for i, ln in enumerate(script["lines"]):
        path = os.path.join(out, f"line_{i:02d}.wav")
        if silent:
            dur = max(1.6, len(ln["tts"]) / 15.0)
            audio = np.zeros(int(dur * SR), dtype=np.float32)
            sr = SR
        else:
            if REF:
                audio = tts.infer(ln["tts"], ref_audio=REF, denoise=True)
            else:
                audio = tts.infer(ln["tts"], voice=VOICE)
            audio = np.asarray(audio, dtype=np.float32).reshape(-1)
            sr = tts.sample_rate
            audio = trim(audio, sr)
        write_wav(path, audio, sr)
        if not silent:
            cham_lai(path)
        timing.append({"file": path, "dur": round(do_dai(path), 3)})
        if CHU_KHOP and not silent:
            w = khop_chu(path, ln["tts"])
            if w:
                timing[-1]["words"] = w
        print(f"[{i}] {timing[-1]['dur']:.2f}s  {ln['tts']}", file=sys.stderr)
    json.dump({"voice": None if silent else (f"mẫu:{os.path.basename(REF)}" if REF else VOICE), "lines": timing}, open(os.path.join(out, "timing.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
