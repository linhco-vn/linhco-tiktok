// Đổi tiêu đề một video YouTube ĐÃ HẸN mà CHƯA LÊN (riêng tư, có giờ đăng) của kênh Linh Cơ.
// Dùng: node tools/doi_ten_yt.mjs <id video> "<tiêu đề mới>"
// Giữ nguyên mô tả, thẻ, danh mục; video đã công khai thì không đổi (tránh đụng bài đang chạy).
// Biến môi trường: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN. Không in token.
const [id, ten] = process.argv.slice(2);
if (!/^[\w-]{11}$/.test(id || "") || !ten || ten.length > 100 || /[<>]/.test(ten)) { console.error("Cần id video hợp lệ và tiêu đề ≤100 ký tự, không có < >"); process.exit(2); }
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
const tok = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }),
}).then((r) => r.json());
if (!tok.access_token) { console.error("Lỗi OAuth:", tok.error); process.exit(1); }
const auth = { Authorization: `Bearer ${tok.access_token}` };
const v = (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=${id}`, { headers: auth }).then((r) => r.json())).items?.[0];
if (!v) { console.error("Không thấy video", id); process.exit(1); }
if (v.status.privacyStatus !== "private" || !v.status.publishAt) { console.error("Video không ở trạng thái đã hẹn chưa lên, không đổi."); process.exit(1); }
const { title: cu, description, tags, categoryId, defaultLanguage } = v.snippet;
const res = await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet", {
  method: "PUT", headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ id, snippet: { title: ten, description, tags, categoryId, ...(defaultLanguage ? { defaultLanguage } : {}) } }),
}).then((r) => r.json());
if (res.error) { console.error("Lỗi:", res.error.message); process.exit(1); }
console.log(JSON.stringify({ kenh: "yt", id, ok: true, cu, moi: res.snippet.title, hen: v.status.publishAt }));
