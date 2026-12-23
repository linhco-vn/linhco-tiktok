// Đăng video Linh Cơ lên Facebook (Reels của Trang), Instagram (Reels) và Threads.
// Dùng: node tools/dang_bai.mjs <video.mp4> <mo-ta.txt> <video_url_cong_khai> [--thu]
//   --thu: làm mọi bước (tải video lên, tạo bài chờ) trừ bước đăng công khai, để kiểm tra.
// Biến môi trường: FB_PAGE_TOKEN, FB_PAGE_ID, IG_TOKEN, THREADS_TOKEN (thiếu kênh nào thì bỏ qua kênh đó),
//   YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (YouTube),
//   KENH (vd "fb,ig,th,yt" — chỉ đăng các kênh này), DA_DANG (các kênh đã đăng trước đó, bỏ qua để không đăng trùng),
//   HEN_GIO (giờ đăng ISO 8601, vd 2026-12-24T05:00:00+07:00): tải lên trước, Facebook và YouTube tự đăng đúng giờ.
//     Instagram và Threads không cho hẹn giờ qua API nên luôn bị bỏ qua khi có HEN_GIO.
//   FB_NHAP=1 (biến kho vars.FB_NHAP): Facebook chỉ tải lên thành Bản nháp của Trang (không ai thấy, không hẹn giờ);
//     muốn công khai thì đăng từ Meta Business Suite → Nội dung → Bản nháp. Xóa biến để đăng công khai như cũ.
// In ra một dòng JSON kết quả mỗi kênh; thoát mã 1 nếu có kênh lỗi.
import { readFileSync, statSync, appendFileSync, existsSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { basename } from "node:path";

const [video, moTaFile, videoUrl] = process.argv.slice(2);
const THU = process.argv.includes("--thu");
const V = "v23.0";
const G = `https://graph.facebook.com/${V}`;
const T = "https://graph.threads.net/v1.0";
const moTa = readFileSync(moTaFile, "utf8").trim();
const bytes = readFileSync(video);
const size = statSync(video).size;
const kenh = (process.env.KENH || "fb,ig,th,yt").split(",");
const daDang = (process.env.DA_DANG || "").split(",").filter(Boolean);
const HEN = process.env.HEN_GIO || "";
const henS = HEN ? Math.floor(Date.parse(HEN) / 1000) : 0;
if (HEN && !(henS > Date.now() / 1000 + 900)) { console.error("HEN_GIO phải là giờ ISO 8601 sau ít nhất 15 phút"); process.exit(2); }
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(url, opt = {}) {
  const r = await fetch(url, opt);
  const t = await r.text();
  let j;
  try { j = JSON.parse(t); } catch { j = { raw: t.slice(0, 300) }; }
  if (!r.ok || j.error) throw new Error(j.error ? `${j.error.message}${j.error.error_user_msg ? " – " + j.error.error_user_msg : ""} (mã ${j.error.code}${j.error.error_subcode ? "/" + j.error.error_subcode : ""})` : `HTTP ${r.status} ${j.raw || ""}`);
  return j;
}
const form = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== undefined && v !== ""));

// ---------- Facebook: Reels của Trang ----------
async function facebook() {
  const tok = process.env.FB_PAGE_TOKEN, page = process.env.FB_PAGE_ID;
  const s = await api(`${G}/${page}/video_reels`, { method: "POST", body: form({ upload_phase: "start", access_token: tok }) });
  await api(`https://rupload.facebook.com/video-upload/${V}/${s.video_id}`, {
    method: "POST", headers: { Authorization: `OAuth ${tok}`, offset: "0", file_size: String(size) }, body: bytes,
  });
  if (THU) return { id: s.video_id, ghiChu: "đã tải video lên, chưa đăng (chế độ thử)" };
  if (process.env.FB_NHAP === "1") {
    await api(`${G}/${page}/video_reels`, { method: "POST", body: form({ upload_phase: "finish", video_id: s.video_id, video_state: "DRAFT", description: coLink(moTa, "fb"), access_token: tok }) });
    return { id: s.video_id, ghiChu: "bản nháp Facebook (FB_NHAP=1), chưa công khai" };
  }
  if (HEN) {
    await api(`${G}/${page}/video_reels`, { method: "POST", body: form({ upload_phase: "finish", video_id: s.video_id, video_state: "SCHEDULED", scheduled_publish_time: String(henS), description: coLink(moTa, "fb"), access_token: tok }) });
    const st = await api(`${G}/${s.video_id}?fields=status&access_token=${tok}`).catch(() => ({}));
    if (st.status?.video_status === "error" || st.status?.processing_phase?.status === "error") throw new Error("Facebook báo lỗi xử lý video");
    return { id: s.video_id, hen: HEN };
  }
  await api(`${G}/${page}/video_reels`, { method: "POST", body: form({ upload_phase: "finish", video_id: s.video_id, video_state: "PUBLISHED", description: coLink(moTa, "fb"), access_token: tok }) });
  // Chờ Facebook xử lý xong để biết chắc đã lên.
  for (let i = 0; i < 40; i++) {
    const st = await api(`${G}/${s.video_id}?fields=status,permalink_url&access_token=${tok}`);
    const p = st.status?.publishing_phase?.status, v = st.status?.video_status;
    if (v === "error" || st.status?.processing_phase?.status === "error") throw new Error("Facebook báo lỗi xử lý video");
    if (p === "complete" || v === "ready") return { id: s.video_id, link: st.permalink_url ? `https://www.facebook.com${st.permalink_url}` : undefined };
    await ngu(15000);
  }
  return { id: s.video_id, ghiChu: "đã gửi, Facebook còn đang xử lý" };
}

// ---------- Instagram: Reels (token System User EAA, đi qua Trang) ----------
async function instagram() {
  const tok = process.env.IG_TOKEN, page = process.env.FB_PAGE_ID;
  const pg = await api(`${G}/${page}?fields=instagram_business_account&access_token=${tok}`);
  const ig = pg.instagram_business_account?.id;
  if (!ig) throw new Error("Không tìm thấy tài khoản Instagram liên kết với Trang");
  // Instagram tự tải video từ đường link công khai (Release của repo). is_ai_generated: gắn nhãn "Thông tin về AI" (ảnh và giọng đọc làm bằng AI).
  const c = await api(`${G}/${ig}/media`, { method: "POST", body: form({ media_type: "REELS", video_url: videoUrl, caption: moTa.slice(0, 2200), share_to_feed: "true", is_ai_generated: "true", access_token: tok }) });
  for (let i = 0; i < 40; i++) {
    const st = await api(`${G}/${c.id}?fields=status_code,status&access_token=${tok}`);
    if (st.status_code === "FINISHED") break;
    if (st.status_code === "ERROR" || st.status_code === "EXPIRED") throw new Error(`Instagram xử lý video lỗi: ${st.status || st.status_code}`);
    if (i === 39) throw new Error("Instagram xử lý video quá 10 phút");
    await ngu(15000);
  }
  if (THU) return { id: c.id, ghiChu: "video đã xử lý xong, chưa đăng (chế độ thử)" };
  const p = await api(`${G}/${ig}/media_publish`, { method: "POST", body: form({ creation_id: c.id, access_token: tok }) });
  const m = await api(`${G}/${p.id}?fields=permalink&access_token=${tok}`).catch(() => ({}));
  return { id: p.id, link: m.permalink };
}

// ---------- Threads: video kèm chữ (tối đa 500 ký tự) ----------
// Link bấm được về web kèm mã nguồn (utm_source) để trang thống kê biết khách đến từ kênh nào.
// Instagram không cho bấm link trong mô tả nên giữ nguyên chữ linhco.vn.
// Trang đích riêng của video (link trong <video>-yt.json, do script.py ghi): trang ngày, trang tử vi, giải mộng…
function linkRieng() {
  try {
    const f = video.replace(/\.mp4$/, "-yt.json");
    const l = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")).link : "";
    return /^https:\/\/linhco\.vn\/[A-Za-z0-9/_-]*$/.test(l || "") ? l : "https://linhco.vn/";
  } catch { return "https://linhco.vn/"; }
}
function coLink(s, ma) {
  const url = `${linkRieng()}?utm_source=${ma}`;
  return /tại linhco\.vn/.test(s) ? s.replace(/tại linhco\.vn/, `tại ${url}`) : `${s}\n👉 ${url}`;
}
function chuThreads(s) {
  if (s.length <= 500) return s;
  const cat = s.slice(0, 497);
  return cat.slice(0, Math.max(cat.lastIndexOf("\n"), cat.lastIndexOf(" "), 400)).trimEnd() + "…";
}
async function threads() {
  const tok = process.env.THREADS_TOKEN;
  const canhBao = undefined;
  const c = await api(`${T}/me/threads`, { method: "POST", body: form({ media_type: "VIDEO", video_url: videoUrl, text: chuThreads(coLink(moTa, "threads")), access_token: tok }) });
  for (let i = 0; i < 40; i++) {
    const st = await api(`${T}/${c.id}?fields=status,error_message&access_token=${tok}`);
    if (st.status === "FINISHED") break;
    if (st.status === "ERROR" || st.status === "EXPIRED") throw new Error(`Threads xử lý video lỗi: ${st.error_message || st.status}`);
    if (i === 39) throw new Error("Threads xử lý video quá 10 phút");
    await ngu(15000);
  }
  if (THU) return { id: c.id, ghiChu: "video đã xử lý xong, chưa đăng (chế độ thử)", canhBao };
  const p = await api(`${T}/me/threads_publish`, { method: "POST", body: form({ creation_id: c.id, access_token: tok }) });
  const m = await api(`${T}/${p.id}?fields=permalink&access_token=${tok}`).catch(() => ({}));
  return { id: p.id, link: m.permalink, canhBao };
}

// ---------- YouTube: gọi tools/dang_youtube.mjs (tiêu đề/mô tả/thẻ từ <video>-yt.json; thiếu thì tự dựng từ mô tả) ----------
async function youtube() {
  let meta = video.replace(/\.mp4$/, "-yt.json");
  let m = {};
  try { if (existsSync(meta)) m = JSON.parse(readFileSync(meta, "utf8")); } catch { m = {}; }
  if (!m.title) {
    const dong = moTa.split("\n")[0].replace(/#\S+/g, "").trim().slice(0, 80);
    m = { title: `${dong} #shorts`, desc: moTa, tags: "lịch âm, linhco.vn, ngày tốt, lịch vạn niên" };
  }
  // Đầu mô tả YouTube luôn có link bấm được về web (YouTube chỉ hiện vài dòng đầu).
  const dich = `${linkRieng()}?utm_source=youtube`;
  m.desc = `👉 ${m.link_chu ? `${m.link_chu}: ` : ""}${dich}\n\n${String(m.desc || "").replace(/https?:\/\/linhco\.vn\/[A-Za-z0-9/_-]*\?utm_source=youtube\s*/g, "")}`;
  delete m.link; delete m.link_chu;
  meta = "yt-tam.json";
  writeFileSync(meta, JSON.stringify(m));
  if (THU) return { ghiChu: "bỏ qua ở chế độ thử (YouTube không có bước tạo bài chờ)" };
  const out = execFileSync("node", [new URL("./dang_youtube.mjs", import.meta.url).pathname, video, meta, ...(HEN ? [`--publish-at=${HEN}`] : [])], { encoding: "utf8", env: process.env, stdio: ["ignore", "pipe", "pipe"] }).trim().split("\n").pop();
  const r = JSON.parse(out);
  // Hẹn giờ: đối chiếu ngay trạng thái YouTube ghi nhận (riêng tư + đúng giờ). Lệch thì cảnh báo, không đăng lại (video đã tải).
  const lech = HEN && (r.privacy !== "private" || Date.parse(r.publishAt) !== Date.parse(HEN)) ? `YouTube ghi nhận ${r.privacy}, giờ ${r.publishAt || "không có"}: cần sửa tay` : undefined;
  // Xếp vào danh sách phát. Lỗi ở bước này chỉ cảnh báo: video đã đăng rồi, báo lỗi sẽ làm lần chạy sau đăng trùng.
  let danhSach, canhBao;
  try {
    const ten = basename(video, ".mp4");
    danhSach = execFileSync("node", [new URL("./xep_danh_sach.mjs", import.meta.url).pathname, ["ngay", "le"].includes(ten) ? ten : "chu-de", r.id], { encoding: "utf8", env: process.env, stdio: ["ignore", "pipe", "pipe"], timeout: 60000 }).trim();
  } catch (e) { canhBao = `chưa xếp được vào danh sách phát: ${String(e.stderr || e.message).trim().slice(0, 300)}`; }
  return { id: r.id, link: r.link, danhSach, canhBao: [lech, canhBao].filter(Boolean).join("; ") || undefined, ...(HEN ? { hen: r.publishAt || HEN } : {}) };
}

const KENH = [
  { ma: "fb", ten: "Facebook", can: ["FB_PAGE_TOKEN", "FB_PAGE_ID"], chay: facebook },
  { ma: "ig", ten: "Instagram", can: ["IG_TOKEN", "FB_PAGE_ID"], chay: instagram },
  { ma: "th", ten: "Threads", can: ["THREADS_TOKEN"], chay: threads },
  { ma: "yt", ten: "YouTube", can: ["YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"], chay: youtube },
];
let loi = 0;
const kq = [];
// Ba kênh chạy song song cho nhanh.
await Promise.all(KENH.map(async (k) => {
  if (!kenh.includes(k.ma) || (HEN && !["fb", "yt"].includes(k.ma))) return;
  if (daDang.includes(k.ma)) { kq.push({ kenh: k.ma, ten: k.ten, ok: true, ghiChu: "đã đăng từ trước, bỏ qua" }); return; }
  const thieu = k.can.filter((x) => !process.env[x]);
  if (thieu.length) { kq.push({ kenh: k.ma, ten: k.ten, ok: false, boQua: true, ghiChu: `chưa có ${thieu.join(", ")}` }); return; }
  try { kq.push({ kenh: k.ma, ten: k.ten, ok: true, ...(await k.chay()) }); }
  catch (e) { loi++; kq.push({ kenh: k.ma, ten: k.ten, ok: false, loi: e.message }); }
}));
for (const r of kq) console.log(JSON.stringify(r));
if (process.env.GITHUB_OUTPUT) {
  const xong = kq.filter((r) => r.ok && !THU && !r.ghiChu?.startsWith("đã đăng từ trước")).map((r) => r.kenh);
  appendFileSync(process.env.GITHUB_OUTPUT, `xong=${xong.join(",")}\n`);
}
process.exit(loi ? 1 : 0);
