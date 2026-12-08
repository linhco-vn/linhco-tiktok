// Kiểm tra chữ bị đè trong bản HyperFrames.
// Dùng: node kiem_tra_de.mjs <thư mục dự án có index.html> [bước giây]
// Với mỗi thời điểm: (1) hai chữ đang hiện rõ không được chồng lên nhau;
// (2) không có hình/thẻ nào nằm đè lên chữ (lấy mẫu vài điểm trong khung chữ).
// Lỗi → in danh sách và thoát mã 1.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import os from "os";
import { execSync } from "child_process";

const proj = path.resolve(process.argv[2] || ".");
const step = parseFloat(process.argv[3] || "0.2");
const require = createRequire(path.join(process.env.HF_HOME || process.cwd(), "node_modules", "x.js"));
const puppeteer = require("puppeteer-core");

function findChrome() {
  for (const k of ["PRODUCER_HEADLESS_SHELL_PATH", "PUPPETEER_EXECUTABLE_PATH", "CHROME_PATH"])
    if (process.env[k] && fs.existsSync(process.env[k])) return process.env[k];
  const roots = [path.join(os.homedir(), ".cache", "puppeteer"), "/opt/pw-browsers"];
  for (const r of roots) {
    if (!fs.existsSync(r)) continue;
    try {
      const f = execSync(`find ${r} -type f \\( -name chrome-headless-shell -o -name chrome \\) -perm -u+x 2>/dev/null | head -1`).toString().trim();
      if (f) return f;
    } catch {}
  }
  for (const c of ["google-chrome", "chromium", "chromium-browser"]) {
    try { const f = execSync(`which ${c}`).toString().trim(); if (f) return f; } catch {}
  }
  throw new Error("Không tìm thấy Chrome");
}

const browser = await puppeteer.launch({ executablePath: findChrome(), args: ["--no-sandbox", "--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920 });
await page.goto("file://" + path.join(proj, "index.html"), { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const total = await page.evaluate(() => parseFloat(document.getElementById("root").dataset.duration));

const bad = await page.evaluate(async (total, step) => {
  const tl = window.__timelines.main;
  const clips = [...document.querySelectorAll("[data-start]")].filter((e) => e.id !== "root");
  const effOp = (el) => {
    let o = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden") return 0;
      o *= parseFloat(cs.opacity);
    }
    return o;
  };
  const name = (el) => (el.textContent || "").trim().slice(0, 30);
  const out = [];
  const seen = new Set();
  for (let t = 0; t < total; t += step) {
    for (const c of clips) {
      const a = parseFloat(c.dataset.start), d = parseFloat(c.dataset.duration);
      c.style.display = t >= a && t < a + d ? "" : "none";
    }
    tl.seek(t, false);
    // các chữ đang hiện rõ
    const texts = [];
    const walker = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement;
      if (el.closest("[data-bo-qua]")) continue;
      if (effOp(el) < 0.9) continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) {
        if (r.width < 2 || r.height < 2) continue;
        // khung chữ thực (bỏ phần đệm trên/dưới của dòng)
        const pad = r.height * 0.18;
        texts.push({ el, x0: r.left + 2, x1: r.right - 2, y0: r.top + pad, y1: r.bottom - pad });
      }
    }
    const rep = (k, msg) => { if (!seen.has(k)) { seen.add(k); out.push(`${t.toFixed(1)}s: ${msg}`); } };
    for (let i = 0; i < texts.length; i++) {
      const A = texts[i];
      for (let j = i + 1; j < texts.length; j++) {
        const B = texts[j];
        if (A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
        const ox = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0), oy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0);
        if (ox > 3 && oy > 3) rep(`tt|${name(A.el)}|${name(B.el)}`, `chữ "${name(A.el)}" chồng lên "${name(B.el)}"`);
      }
      // điểm mẫu trong khung chữ: phần tử nhìn thấy trên cùng phải là chính chữ đó
      const pts = [[0.5, 0.5], [0.15, 0.5], [0.85, 0.5]];
      for (const [fx, fy] of pts) {
        const x = A.x0 + (A.x1 - A.x0) * fx, y = A.y0 + (A.y1 - A.y0) * fy;
        if (x < 0 || y < 0 || x >= 1080 || y >= 1920) continue;
        for (const e of document.elementsFromPoint(x, y)) {
          if (getComputedStyle(e).pointerEvents === "none" || effOp(e) < 0.05) continue;
          if (e === A.el || A.el.contains(e) || e.contains(A.el)) break;
          if (e.closest("[data-bo-qua]") || e.tagName.toLowerCase() === "svg") continue;
          rep(`oc|${name(A.el)}|${e.id || e.className}`, `chữ "${name(A.el)}" bị "${e.id || e.getAttribute("class") || e.tagName}" che`);
          break;
        }
      }
    }
  }
  return out;
}, total, step);

await browser.close();
if (bad.length) {
  console.log("LỖI CHỮ BỊ ĐÈ (" + bad.length + "):\n" + bad.slice(0, 40).join("\n"));
  process.exit(1);
}
console.log("Không có chữ bị đè.");
