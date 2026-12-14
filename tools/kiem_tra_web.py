"""Rà soát thực tế linhco.vn (chạy trên GitHub Actions): đọc robots, sitemap, tải từng trang như trình duyệt,
kiểm tra mã trả về, tiêu đề, mô tả, canonical, noindex, H1, độ dài chữ, liên kết nội bộ hỏng, chuyển hướng.
Kết quả: bao-cao-web/ket-qua.json và bao-cao-web/tom-tat.md"""
import json, os, re, sys, time, collections, concurrent.futures as cf
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse
import requests

BASE = "https://linhco.vn"
UA = "Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 linhco-kiemtra"
GBOT = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
S = requests.Session(); S.headers["User-Agent"] = UA
OUT = "bao-cao-web"; os.makedirs(OUT, exist_ok=True)


class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.title = ""; s.in_t = s.skip = 0; s.meta = {}; s.canon = None; s.h1 = []; s.links = set()
        s.text = []; s.in_h1 = 0; s.ld = 0; s.main = 0; s.maintext = []; s.imgs_noalt = 0
    def handle_starttag(s, t, a):
        a = dict(a)
        if t == "title": s.in_t = 1
        if t in ("script", "style", "noscript"): s.skip += 1
        if t == "script" and a.get("type") == "application/ld+json": s.ld += 1
        if t == "meta" and a.get("name"): s.meta[a["name"].lower()] = a.get("content", "")
        if t == "link" and (a.get("rel") or "").lower() == "canonical": s.canon = a.get("href")
        if t == "h1": s.in_h1 = 1; s.h1.append("")
        if t == "main": s.main += 1
        if t == "a" and a.get("href"): s.links.add(a["href"])
        if t == "img" and not a.get("alt"): s.imgs_noalt += 1
    def handle_endtag(s, t):
        if t == "title": s.in_t = 0
        if t in ("script", "style", "noscript"): s.skip = max(0, s.skip - 1)
        if t == "h1": s.in_h1 = 0
        if t == "main": s.main = max(0, s.main - 1)
    def handle_data(s, d):
        if s.in_t: s.title += d
        if s.skip: return
        if s.in_h1 and s.h1: s.h1[-1] += d
        s.text.append(d)
        if s.main: s.maintext.append(d)


def words(parts):
    return len(re.findall(r"\w+", " ".join(parts)))


def get(url, ua=None, redirects=True):
    t = time.time()
    try:
        r = S.get(url, timeout=30, allow_redirects=redirects, headers={"User-Agent": ua} if ua else None)
        return r, time.time() - t
    except Exception as e:
        return e, time.time() - t


def page(url):
    r, dt = get(url)
    if isinstance(r, Exception):
        return {"url": url, "err": str(r)[:200]}
    d = {"url": url, "code": r.status_code, "final": r.url, "ms": int(dt * 1000), "kb": len(r.content) // 1024,
         "hist": [h.status_code for h in r.history], "xrobots": r.headers.get("x-robots-tag")}
    if "html" in r.headers.get("content-type", ""):
        p = P(); p.feed(r.text)
        d.update(title=p.title.strip(), desc=p.meta.get("description", ""), robots=p.meta.get("robots", ""),
                 canon=p.canon, h1=[x.strip() for x in p.h1], words=words(p.text), mainwords=words(p.maintext),
                 ld=p.ld, noalt=p.imgs_noalt,
                 links=sorted({urljoin(r.url, l).split("#")[0] for l in p.links
                               if urlparse(urljoin(r.url, l)).netloc in ("linhco.vn", "")}))
    return d


def sitemap_urls():
    urls, todo = [], [BASE + "/sitemap-index.xml"]
    while todo:
        u = todo.pop(); r = S.get(u, timeout=30)
        locs = re.findall(r"<loc>([^<]+)</loc>", r.text)
        if "<sitemapindex" in r.text: todo += locs
        else: urls += locs
    return urls


def main():
    rep = {"luc": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())}
    rep["robots"] = S.get(BASE + "/robots.txt", timeout=30).text
    sm = sitemap_urls(); rep["sitemap_n"] = len(sm)
    with cf.ThreadPoolExecutor(8) as ex:
        pages = list(ex.map(page, sm))
    known = {p["url"] for p in pages}
    links = collections.Counter(l for p in pages for l in p.get("links", []))
    extra = [l for l in links if l not in known and urlparse(l).netloc == "linhco.vn"]
    with cf.ThreadPoolExecutor(8) as ex:
        lp = list(ex.map(lambda u: (u, get(u)[0]), extra))
    rep["link_ngoai_sitemap"] = [{"url": u, "code": (r.status_code if not isinstance(r, Exception) else str(r)[:80]),
                                  "final": (r.url if not isinstance(r, Exception) else None), "so_lan": links[u]} for u, r in lp]
    # kiểm tra đặc biệt
    sp = {}
    for name, u, ua in [("id.vn", "https://linhco.id.vn/lich/", None), ("www", "https://www.linhco.vn/", None),
                        ("http", "http://linhco.vn/", None), ("khong-gach", BASE + "/lich", None),
                        ("trang-sai", BASE + "/khong-co-trang-nay-123/", None), ("?d=", BASE + "/lich/?d=2027-02-06", None),
                        ("googlebot-home", BASE + "/", GBOT), ("googlebot-van-khan", BASE + "/van-khan/ong_tao/", GBOT),
                        ("api-dem", BASE + "/api/dem", None), ("ads.txt", BASE + "/ads.txt", None), ("mebe-cu", BASE + "/me-va-be/", None),
                        ("ghep-doi", BASE + "/ghep-doi/", None)]:
        r, dt = get(u, ua, redirects=False)
        if isinstance(r, Exception): sp[name] = str(r)[:120]; continue
        x = {"code": r.status_code, "loc": r.headers.get("location"), "ms": int(dt * 1000)}
        if name.startswith("googlebot") or name == "?d=":
            p = P(); p.feed(r.text); x.update(canon=p.canon, robots=p.meta.get("robots"), words=words(p.text), title=p.title.strip())
        sp[name] = x
    rep["dac_biet"] = sp
    rep["trang"] = pages
    json.dump(rep, open(f"{OUT}/ket-qua.json", "w"), ensure_ascii=False, indent=1)

    # tóm tắt
    L = [f"# Rà soát linhco.vn – {rep['luc']}", f"Sitemap: {len(sm)} trang"]
    codes = collections.Counter(p.get("code", "lỗi") for p in pages); L.append(f"Mã trả về: {dict(codes)}")
    bad = [p for p in pages if p.get("code") != 200 or p.get("hist")]
    L.append(f"\n## Trang sitemap không trả 200 trực tiếp ({len(bad)})"); L += [f"- {p['url']} {p.get('code')} {p.get('hist')} → {p.get('final')}" for p in bad[:30]]
    nc = [p for p in pages if p.get("canon") and p["canon"].rstrip("/") != p["url"].rstrip("/")]
    L.append(f"\n## Canonical khác URL ({len(nc)})"); L += [f"- {p['url']} → {p['canon']}" for p in nc[:30]]
    ni = [p for p in pages if "noindex" in (p.get("robots") or "") or "noindex" in (p.get("xrobots") or "")]
    L.append(f"\n## Có noindex mà nằm trong sitemap ({len(ni)})"); L += [f"- {p['url']}" for p in ni[:30]]
    L.append(f"\n## Không có / nhiều H1"); L += [f"- {p['url']} {p.get('h1')}" for p in pages if len(p.get("h1", [])) != 1][:30]
    for k in ("title", "desc"):
        c = collections.Counter(p.get(k) for p in pages if p.get(k)); du = {t: n for t, n in c.items() if n > 1}
        L.append(f"\n## {k} trùng ({sum(du.values())} trang)"); L += [f"- {n}× {t[:100]}" for t, n in sorted(du.items(), key=lambda x: -x[1])[:15]]
    L.append(f"\n## Thiếu mô tả: {sum(1 for p in pages if not p.get('desc'))}")
    ws = sorted((p.get("mainwords") or p.get("words", 0), p["url"]) for p in pages if "code" in p)
    L.append("\n## Ít chữ nhất (chữ trong <main>)"); L += [f"- {w} {u}" for w, u in ws[:25]]
    grp = collections.defaultdict(list)
    for p in pages: grp[(urlparse(p["url"]).path.split("/") + [""])[1]].append(p.get("mainwords") or p.get("words", 0))
    L.append("\n## Theo nhóm: số trang / chữ trung bình"); L += [f"- /{g}/: {len(v)} trang, ~{sum(v)//max(1,len(v))} chữ" for g, v in sorted(grp.items(), key=lambda x: -len(x[1]))]
    sl = sorted(pages, key=lambda p: -p.get("ms", 0))[:10]
    L.append("\n## Chậm nhất"); L += [f"- {p.get('ms')} ms, {p.get('kb')} KB {p['url']}" for p in sl]
    L.append(f"\nThời gian trung bình: {sum(p.get('ms',0) for p in pages)//max(1,len(pages))} ms")
    br = [x for x in rep["link_ngoai_sitemap"] if x["code"] != 200]
    L.append(f"\n## Liên kết nội bộ ngoài sitemap: {len(extra)} đường, lỗi/chuyển hướng {len(br)}"); L += [f"- {x['code']} ({x['so_lan']} chỗ) {x['url']} → {x['final']}" for x in br[:40]]
    orphan = [u for u in sm if links[u] == 0]
    L.append(f"\n## Trang sitemap không có trang nào trỏ tới ({len(orphan)})"); L += [f"- {u}" for u in orphan[:30]]
    L.append("\n## Kiểm tra đặc biệt"); L += [f"- {k}: {v}" for k, v in sp.items()]
    L.append("\n## robots.txt\n```\n" + rep["robots"] + "\n```")
    open(f"{OUT}/tom-tat.md", "w").write("\n".join(L))
    print("\n".join(L))


if __name__ == "__main__":
    main()
