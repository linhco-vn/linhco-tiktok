// Cấp quyền một lần cho ứng dụng TikTok "Linh Cơ" (Content Posting API, đưa video vào Bản nháp TikTok).
// Chủ dự án tự chạy trên máy: node tools/tiktok_uy_quyen.mjs
//   1. Dán Client key và Client secret (lấy ở developers.tiktok.com → app Linh Cơ → Sandbox/Production → Credentials).
//   2. Mở đường link in ra, đăng nhập tài khoản TikTok đăng video Linh Cơ, bấm Cho phép.
//   3. Trình duyệt chuyển tới linhco.vn/tiktok-ok/?code=... (trang báo không tìm thấy là bình thường): dán cả địa chỉ đó vào đây.
// Khóa và token được đưa thẳng vào GitHub Secrets của linhco-vn/linhco-tiktok bằng gh (không in ra màn hình, không ghi tệp):
//   TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET, TIKTOK_REFRESH_TOKEN (hạn 365 ngày, hết hạn thì chạy lại tệp này).
import readline from "node:readline";
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";

const REPO = "linhco-vn/linhco-tiktok";
const REDIRECT = "https://linhco.vn/tiktok-ok/";
const GH = process.env.GH || (process.platform === "win32" ? `${process.env.LOCALAPPDATA}\\Programs\\gh\\gh.exe` : "gh");

function hoi(cau, an = false) {
  return new Promise((ok) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (an) {
      rl._writeToOutput = (s) => { if (s.startsWith(cau)) rl.output.write(cau); else if (!s.includes("\n")) rl.output.write("*"); else rl.output.write("\n"); };
    }
    rl.question(cau, (v) => { rl.close(); if (an) process.stdout.write("\n"); ok(v.trim()); });
  });
}
function luuBiMat(ten, giaTri) {
  const r = spawnSync(GH, ["secret", "set", ten, "-R", REPO], { input: giaTri, stdio: ["pipe", "ignore", "pipe"] });
  if (r.status !== 0) throw new Error(`Không lưu được ${ten}: ${String(r.stderr || "").trim()}`);
  console.log(`Đã lưu ${ten} vào GitHub Secrets.`);
}

const key = await hoi("Client key: ");
const secret = await hoi("Client secret (gõ/dán sẽ hiện dấu *): ", true);
if (!key || !secret) { console.error("Thiếu Client key hoặc Client secret."); process.exit(1); }
const state = randomBytes(8).toString("hex");
const url = "https://www.tiktok.com/v2/auth/authorize/?" + new URLSearchParams({
  client_key: key, scope: "user.info.basic,video.upload", response_type: "code", redirect_uri: REDIRECT, state,
});
console.log("\nMở đường link này trong trình duyệt, đăng nhập tài khoản TikTok của Linh Cơ rồi bấm Cho phép:\n\n" + url + "\n");
const back = await hoi("Dán địa chỉ trang linhco.vn/tiktok-ok/?code=... vào đây: ");
let u;
try { u = new URL(back); } catch { console.error("Địa chỉ không hợp lệ."); process.exit(1); }
if (u.searchParams.get("error")) { console.error("TikTok báo lỗi: " + u.searchParams.get("error_description")); process.exit(1); }
if (u.searchParams.get("state") !== state) { console.error("Mã state không khớp, hãy chạy lại từ đầu."); process.exit(1); }
const code = u.searchParams.get("code");
if (!code) { console.error("Không thấy code trong địa chỉ."); process.exit(1); }

const r = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
  method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ client_key: key, client_secret: secret, code, grant_type: "authorization_code", redirect_uri: REDIRECT }),
});
const j = await r.json().catch(() => ({}));
if (!r.ok || !j.refresh_token) { console.error(`Đổi mã thất bại: ${j.error || r.status} ${j.error_description || ""}`); process.exit(1); }
if (!String(j.scope || "").includes("video.upload")) { console.error(`Tài khoản chưa cấp quyền video.upload (được cấp: ${j.scope}).`); process.exit(1); }
luuBiMat("TIKTOK_CLIENT_KEY", key);
luuBiMat("TIKTOK_CLIENT_SECRET", secret);
luuBiMat("TIKTOK_REFRESH_TOKEN", j.refresh_token);
const het = new Date(Date.now() + (j.refresh_expires_in || 0) * 1000).toISOString().slice(0, 10);
console.log(`\nXong. Quyền: ${j.scope}. Refresh token dùng được tới khoảng ${het}.`);
