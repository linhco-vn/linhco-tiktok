import re, requests, sys
for u in ["https://linhco.vn/", "https://linhco.vn/van-khan/ong_tao/"]:
    h = requests.get(u, headers={"User-Agent": "Mozilla/5.0 Chrome/131 Mobile linhco-kiemtra"}, timeout=30).text
    parts = []
    for tag in ("style", "script", "svg"):
        for m in re.finditer(rf"<{tag}\b[^>]*>(.*?)</{tag}>", h, re.S):
            parts.append((len(m.group(0)), tag, m.group(0)[:90].replace("\n", " ")))
    parts.sort(reverse=True)
    print(f"\n{u}: tổng {len(h)//1024} KB, nén gzip ~{len(__import__('gzip').compress(h.encode()))//1024} KB")
    for tag in ("style", "script", "svg"):
        print(f"  {tag}: {sum(p[0] for p in parts if p[1]==tag)//1024} KB, {sum(1 for p in parts if p[1]==tag)} khối")
    for n, t, s in parts[:8]: print(f"  {n//1024:4d} KB {t}: {s}")
