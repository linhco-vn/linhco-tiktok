// Xóa một bài ĐÃ HẸN mà CHƯA LÊN (để thay bằng video dựng lại). Không in token.
// Dùng: node tools/xoa_hen.mjs yt <mã video> | fb <mã video>
//   yt: chỉ xóa khi video còn riêng tư và giờ công chiếu còn ở tương lai.
//   fb: chỉ xóa khi bài chưa công khai (bản nháp hoặc hẹn giờ).
// Biến môi trường: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN, FB_PAGE_TOKEN.
const [kenh, id] = process.argv.slice(2);
const ra = (o, ma = 0) => { console.log(JSON.stringify({ kenh, id, ...o })); process.exit(ma); };
if (kenh === "yt") {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) ra({ loi: "mã không hợp lệ" }, 2);
  const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
  const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }) })).json();
  if (!tok.access_token) ra({ loi: "không lấy được quyền YouTube" }, 1);
  const H = { Authorization: `Bearer ${tok.access_token}` };
  const g = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=status&id=${id}`, { headers: H })).json();
  const st = g.items?.[0]?.status;
  if (!st) ra({ bo_qua: "không còn video này" });
  if (st.privacyStatus !== "private" || !st.publishAt || Date.parse(st.publishAt) <= Date.now() + 10 * 60e3)
    ra({ loi: "không xóa: video không còn là video hẹn giờ chưa lên", privacy: st.privacyStatus, publishAt: st.publishAt }, 1);
  const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?id=${id}`, { method: "DELETE", headers: H });
  if (r.status !== 204) ra({ loi: `YouTube trả ${r.status}` }, 1);
  ra({ ok: true, da_xoa: true, publishAt: st.publishAt });
} else if (kenh === "fb") {
  if (!/^\d{5,25}$/.test(id || "")) ra({ loi: "mã không hợp lệ" }, 2);
  const tok = process.env.FB_PAGE_TOKEN, G = "https://graph.facebook.com/v21.0";
  const g = await (await fetch(`${G}/${id}?fields=published&access_token=${tok}`)).json();
  if (g.error) ra({ bo_qua: "không đọc được bài (có thể đã xóa)", fb: g.error.code });
  if (g.published !== false) ra({ loi: "không xóa: bài đã công khai" }, 1);
  const j = await (await fetch(`${G}/${id}?access_token=${tok}`, { method: "DELETE" })).json();
  if (!j.success) ra({ loi: "Facebook không xóa được" }, 1);
  ra({ ok: true, da_xoa: true });
} else ra({ loi: "kênh phải là yt hoặc fb" }, 2);
