// Linhco Poster – upload one Linh Co daily video to Linh Co's own YouTube channel.
// Tải một video Linh Cơ lên kênh YouTube của chính Linh Cơ (YouTube Data API v3, videos.insert, quyền youtube.upload).
//
// Usage / Dùng:
//   node tools/dang_youtube.mjs <video.mp4> <youtube.json> [--private]
//   youtube.json = {"title": "...", "desc": "...", "tags": "a, b, c"}  (written by the video build, script.json → "youtube")
//   --private: upload as private.  --unlisted: upload as unlisted (only people with the link can watch).
//   --publish-at=<ISO 8601>: upload as private and let YouTube publish it at that time (scheduled, like YouTube Studio).
// Environment / Biến môi trường (GitHub Secrets): YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
//   = OAuth client of Google Cloud project "Linhco Poster" and the refresh token of Linh Co's own channel.
//
// Data handling: the script only sends our own video file and metadata to YouTube. It does not read, store
// or analyze any YouTube data (viewers, comments, statistics). Output: the new video id and its URL.
import { readFileSync, statSync } from "node:fs";

const [video, metaFile] = process.argv.slice(2);
const RIENG_TU = process.argv.includes("--private");
const AN = process.argv.includes("--unlisted"); // không công khai: ai có link mới xem được
// Hẹn giờ: tải lên ở chế độ riêng tư, YouTube tự chuyển sang công khai đúng giờ (như "Lên lịch" trong YouTube Studio).
const HEN = process.argv.find((a) => a.startsWith("--publish-at="))?.slice(13);
if (HEN && !(Date.parse(HEN) > Date.now())) { console.error("--publish-at must be a future ISO 8601 time"); process.exit(2); }
if (!video || !metaFile) { console.error("Usage: node tools/dang_youtube.mjs <video.mp4> <youtube.json> [--private|--unlisted]"); process.exit(2); }
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
if (!YT_CLIENT_ID || !YT_CLIENT_SECRET || !YT_REFRESH_TOKEN) { console.error("Missing YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN"); process.exit(2); }

const meta = JSON.parse(readFileSync(metaFile, "utf8"));
const size = statSync(video).size;

// 1) Exchange our refresh token for a short-lived access token (OAuth 2.0).
const tok = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }),
}).then((r) => r.json());
if (!tok.access_token) { console.error("OAuth error:", tok.error, tok.error_description || ""); process.exit(1); }
const auth = { Authorization: `Bearer ${tok.access_token}` };

// 2) Start a resumable upload session (videos.insert, part=snippet,status).
const body = {
  snippet: {
    title: String(meta.title).slice(0, 100),
    description: String(meta.desc || "").slice(0, 4900),
    tags: String(meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 30),
    categoryId: "27", // Education
    defaultLanguage: "vi",
    defaultAudioLanguage: "vi",
  },
  status: { privacyStatus: RIENG_TU || HEN ? "private" : AN ? "unlisted" : "public", ...(HEN ? { publishAt: new Date(HEN).toISOString() } : {}), selfDeclaredMadeForKids: false, embeddable: true, containsSyntheticMedia: true }, // video có ảnh và giọng đọc làm bằng AI → khai báo "nội dung tổng hợp",
};
const init = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
  method: "POST",
  headers: { ...auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": String(size) },
  body: JSON.stringify(body),
});
const session = init.headers.get("location");
if (!init.ok || !session) { console.error("Upload init failed:", init.status, await init.text()); process.exit(1); }

// 3) Send the video bytes, then read the created video resource.
const up = await fetch(session, { method: "PUT", headers: { ...auth, "Content-Type": "video/mp4", "Content-Length": String(size) }, body: readFileSync(video) });
const res = await up.json().catch(() => ({}));
if (!up.ok || !res.id) { console.error("Upload failed:", up.status, JSON.stringify(res).slice(0, 500)); process.exit(1); }
console.log(JSON.stringify({ kenh: "yt", ten: "YouTube", ok: true, id: res.id, privacy: res.status?.privacyStatus, publishAt: res.status?.publishAt, channel: res.snippet?.channelTitle, link: `https://youtube.com/shorts/${res.id}` }));
