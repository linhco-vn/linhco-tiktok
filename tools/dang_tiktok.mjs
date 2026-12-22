// Đưa một video vào Bản nháp (hộp thư) TikTok của tài khoản Linh Cơ: Content Posting API, kiểu tải lên (video.upload).
// Chủ dự án mở ứng dụng TikTok → thông báo/hộp thư → chỉnh rồi bấm Đăng. API này không gửi kèm mô tả: mô tả nằm trong thư Gmail.
// Dùng: node tools/dang_tiktok.mjs <video.mp4>
// Biến môi trường: TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET, TIKTOK_REFRESH_TOKEN (tools/tiktok_uy_quyen.mjs đã lưu vào Secrets).
// In một dòng JSON kết quả; thoát mã 1 nếu lỗi. Không in token.
import { readFileSync, statSync } from "node:fs";

const video = process.argv[2];
const API = "https://open.tiktokapis.com/v2";
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
const ra = (o, ma = 0) => { console.log(JSON.stringify(o)); process.exit(ma); };

try {
  const size = statSync(video).size;
  if (size > 64 * 1024 * 1024) ra({ ok: false, loi: "Video quá 64 MB, cần chia phần (chưa hỗ trợ)" }, 1);
  const t = await fetch(`${API}/oauth/token/`, {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_key: process.env.TIKTOK_CLIENT_KEY, client_secret: process.env.TIKTOK_CLIENT_SECRET, grant_type: "refresh_token", refresh_token: process.env.TIKTOK_REFRESH_TOKEN }),
  }).then((r) => r.json());
  if (!t.access_token) ra({ ok: false, loi: `Không lấy được access token: ${t.error || ""} ${t.error_description || ""}`.trim() }, 1);
  const h = { Authorization: `Bearer ${t.access_token}`, "Content-Type": "application/json; charset=UTF-8" };
  const init = await fetch(`${API}/post/publish/inbox/video/init/`, {
    method: "POST", headers: h,
    body: JSON.stringify({ source_info: { source: "FILE_UPLOAD", video_size: size, chunk_size: size, total_chunk_count: 1 } }),
  }).then((r) => r.json());
  if (init.error?.code !== "ok" || !init.data?.upload_url) ra({ ok: false, loi: `Khởi tạo thất bại: ${init.error?.code} ${init.error?.message || ""}`.trim() }, 1);
  const put = await fetch(init.data.upload_url, {
    method: "PUT", headers: { "Content-Type": "video/mp4", "Content-Length": String(size), "Content-Range": `bytes 0-${size - 1}/${size}` },
    body: readFileSync(video),
  });
  if (!put.ok) ra({ ok: false, loi: `Tải video lên thất bại: HTTP ${put.status}` }, 1);
  const id = init.data.publish_id;
  for (let i = 0; i < 20; i++) {
    await ngu(6000);
    const s = await fetch(`${API}/post/publish/status/fetch/`, { method: "POST", headers: h, body: JSON.stringify({ publish_id: id }) }).then((r) => r.json());
    const st = s.data?.status;
    if (st === "SEND_TO_USER_INBOX" || st === "PUBLISH_COMPLETE") ra({ ok: true, id, trangThai: st });
    if (st === "FAILED") ra({ ok: false, id, loi: `TikTok báo lỗi: ${s.data?.fail_reason || "không rõ"}` }, 1);
  }
  ra({ ok: true, id, trangThai: "đã tải lên, TikTok còn đang xử lý" });
} catch (e) { ra({ ok: false, loi: e.message }, 1); }
