// Chụp ảnh trang linhco.vn trên điện thoại và máy tính (chạy trên GitHub Actions, dùng Chrome có sẵn).
import puppeteer from "puppeteer-core";
import fs from "fs";
const urls = (process.env.URLS || "https://linhco.vn/").split(/\s+/).filter((u) => /^https:\/\/linhco\.vn\/[A-Za-z0-9._/~-]*$/.test(u));
fs.mkdirSync("bao-cao-web/anh", { recursive: true });
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [ten, vp] of [["dt", { width: 400, height: 860, deviceScaleFactor: 2, isMobile: true, hasTouch: true }], ["mt", { width: 1440, height: 900 }]]) {
  for (const u of urls) {
    const p = await b.newPage();
    await p.setViewport(vp);
    await p.goto(u + (u.includes("?") ? "&" : "?") + "khongdem=1", { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1500));
    const f = `bao-cao-web/anh/${ten}-${u.replace(/https:\/\/linhco\.vn\/?/, "").replace(/[\/]/g, "_") || "trang-chu"}.png`;
    await p.screenshot({ path: f, fullPage: ten === "dt" ? false : false });
    // Chụp cả trang (cuộn tới cuối để ảnh lười tải hiện đủ).
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await new Promise((r) => setTimeout(r, 800));
    await p.screenshot({ path: f.replace(".png", "-full.png"), fullPage: true });
    if (ten === "dt") { await p.evaluate(() => window.scrollBy(0, 760)); await new Promise((r) => setTimeout(r, 400)); await p.screenshot({ path: f.replace(".png", "-2.png") }); }
    const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    console.log("ảnh", f, errs.join(" | "));
    await p.close();
  }
}
await b.close();
