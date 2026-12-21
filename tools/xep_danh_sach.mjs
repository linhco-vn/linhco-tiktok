// Linhco Poster – xếp video của kênh YouTube Linh Cơ vào đúng danh sách phát (quyền youtube).
// Dùng:
//   node tools/xep_danh_sach.mjs <ngay|le|chu-de|quang-ba> <mã video>   xếp một video vừa đăng
//   node tools/xep_danh_sach.mjs --cu [--ghi]                 xem các video công khai đã đăng; thêm --ghi mới xếp thật
// Biến môi trường: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN. Không in token.
// Video đã có trong danh sách thì bỏ qua, nên chạy lại không bị trùng.
import { pathToFileURL } from "node:url";

export const DANH_SACH = { ngay: "Lịch Âm Hàng Ngày", le: "Các ngày Lễ", "chu-de": "Văn Hóa & Tâm Linh", "quang-ba": "Quảng bá LinhCơ.vn" };
// Video cũ có tiêu đề không theo mẫu, chủ dự án đã chọn danh sách (21/12/2026).
export const CHON_TAY = { "1_9WnM67SLw": "chu-de", heEv54oLimw: "le", "6Phu_F_V7gA": "ngay", "uhc2UvM-LXU": "quang-ba", be3Vpqrm5E8: "quang-ba" };
const chuan = (s) => String(s).normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim().replace(/\.+$/, ""); // tên trên kênh có thể có dấu chấm cuối

// Nhận loại theo mẫu tiêu đề trong marketing/tiktok/script.py (hàm youtube). Không chắc thì trả null, không đoán.
export function loaiTheoTieuDe(tieuDe) {
  const t = chuan(tieuDe);
  if (/^lịch âm \d{1,2}\/\d{1,2}\/\d{4}/.test(t)) return "ngay";
  if (/\| linhco\.vn( #shorts)?$/.test(t)) return "chu-de";
  if (/\| \d{2}\/\d{2}\/\d{4}( #shorts)?$/.test(t)) return "le";
  return null;
}

export function taoApi(token, tai = fetch) {
  return async (duong, thamSo, than) => {
    const r = await tai(`https://www.googleapis.com/youtube/v3/${duong}?${new URLSearchParams(thamSo)}`, {
      method: than ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, ...(than ? { "Content-Type": "application/json" } : {}) },
      ...(than ? { body: JSON.stringify(than) } : {}),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`YouTube ${duong}: ${j.error?.message || `HTTP ${r.status}`}`);
    return j;
  };
}

export async function tatCa(api, duong, thamSo) {
  const kq = [];
  let trang = "";
  do {
    const j = await api(duong, { ...thamSo, maxResults: "50", ...(trang ? { pageToken: trang } : {}) });
    kq.push(...(j.items || []));
    trang = j.nextPageToken || "";
  } while (trang);
  return kq;
}

export async function maDanhSach(api, can = Object.keys(DANH_SACH)) {
  const ds = await tatCa(api, "playlists", { part: "snippet", mine: "true" });
  return Object.fromEntries(can.map((loai) => {
    const ten = DANH_SACH[loai];
    const thay = ds.filter((d) => chuan(d.snippet.title) === chuan(ten));
    if (thay.length !== 1) throw new Error(`Cần đúng 1 danh sách "${ten}", đang có ${thay.length}. Kênh có: ${ds.map((d) => d.snippet.title).join(" · ")}`);
    return [loai, thay[0].id];
  }));
}

export async function xepMot(api, playlistId, videoId) {
  const co = await api("playlistItems", { part: "id", playlistId, videoId });
  if (co.items?.length) return "đã có sẵn";
  await api("playlistItems", { part: "snippet" }, { snippet: { playlistId, resourceId: { kind: "youtube#video", videoId } } });
  return "đã xếp";
}

export async function xepCu(api, ghi, in_ = console.log) {
  const ma = await maDanhSach(api);
  const kenh = await api("channels", { part: "contentDetails", mine: "true" });
  const tai = kenh.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!tai) throw new Error("Không đọc được danh sách video đã tải lên");
  const video = await tatCa(api, "playlistItems", { part: "snippet,status", playlistId: tai });
  let boQua = 0;
  for (const v of video.reverse()) { // cũ trước, mới sau
    if (v.status?.privacyStatus !== "public") { boQua++; continue; } // không in tên video riêng tư ra log công khai
    const loai = CHON_TAY[v.snippet.resourceId.videoId] || loaiTheoTieuDe(v.snippet.title);
    const kq = !loai ? "CHƯA RÕ LOẠI, bỏ qua" : ghi ? await xepMot(api, ma[loai], v.snippet.resourceId.videoId) : "sẽ xếp";
    in_(`${kq} → ${loai ? DANH_SACH[loai] : "?"} | ${v.snippet.resourceId.videoId} | ${v.snippet.title}`);
  }
  in_(`Tổng ${video.length} video, bỏ qua ${boQua} video không công khai.${ghi ? "" : " (Chạy thử, chưa ghi gì.)"}`);
}

async function chinh() {
  const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
  if (!YT_CLIENT_ID || !YT_CLIENT_SECRET || !YT_REFRESH_TOKEN) throw new Error("Thiếu YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN");
  const [a, b] = process.argv.slice(2);
  if (a !== "--cu" && !(DANH_SACH[a] && /^[\w-]{11}$/.test(b || ""))) throw new Error("Dùng: xep_danh_sach.mjs <ngay|le|chu-de|quang-ba> <mã video> | --cu [--ghi]");
  const tok = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }),
  }).then((r) => r.json());
  if (!tok.access_token) throw new Error(`OAuth: ${tok.error || "không rõ"}`);
  const api = taoApi(tok.access_token);
  if (a === "--cu") return xepCu(api, b === "--ghi");
  console.log(`${await xepMot(api, (await maDanhSach(api, [a]))[a], b)} → ${DANH_SACH[a]}`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) chinh().catch((e) => { console.error(e.message); process.exit(1); });
