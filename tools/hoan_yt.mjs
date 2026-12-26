// Hoãn một video YouTube đã hẹn: bỏ giờ công chiếu, để riêng tư (KHÔNG xóa, mở lại được). Không in token.
// Dùng: node tools/hoan_yt.mjs <mã video>. Chỉ đụng video còn riêng tư và chưa tới giờ.
const id = process.argv[2];
const ra = (o, ma = 0) => { console.log(JSON.stringify({ id, ...o })); process.exit(ma); };
if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) ra({ loi: "mã không hợp lệ" }, 2);
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }) })).json();
if (!tok.access_token) ra({ loi: "không lấy được quyền YouTube" }, 1);
const H = { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/json" };
const g = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=status&id=${id}`, { headers: H })).json();
const st = g.items?.[0]?.status;
if (!st) ra({ bo_qua: "không còn video này" });
if (st.privacyStatus !== "private" || !st.publishAt) ra({ bo_qua: "không phải video hẹn giờ", privacy: st.privacyStatus });
if (Date.parse(st.publishAt) <= Date.now() + 5 * 60e3) ra({ loi: "sát giờ hoặc đã qua giờ, không hoãn", publishAt: st.publishAt }, 1);
const than = { id, status: { privacyStatus: "private", license: st.license, embeddable: st.embeddable, publicStatsViewable: st.publicStatsViewable, selfDeclaredMadeForKids: st.selfDeclaredMadeForKids ?? false, ...(st.containsSyntheticMedia !== undefined ? { containsSyntheticMedia: st.containsSyntheticMedia } : {}) } };
const dat = async (than) => {
  const r = await fetch("https://www.googleapis.com/youtube/v3/videos?part=status", { method: "PUT", headers: H, body: JSON.stringify(than) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) ra({ loi: `YouTube: ${j.error?.message || r.status}` }, 1);
  return j.status || {};
};
// Bỏ giờ hẹn: gửi publishAt null. YouTube đôi khi vẫn giữ giờ cũ → dời giờ hẹn ra xa (31/12/2027), vẫn riêng tư.
let s2 = await dat({ ...than, status: { ...than.status, publishAt: null } });
if (s2.publishAt && Date.parse(s2.publishAt) < Date.parse("2027-12-01T00:00:00Z"))
  s2 = await dat({ ...than, status: { ...than.status, publishAt: "2027-12-31T05:00:00Z" } });
if (s2.privacyStatus !== "private" || (s2.publishAt && Date.parse(s2.publishAt) < Date.parse("2027-12-01T00:00:00Z")))
  ra({ loi: "chưa hoãn được", privacy: s2.privacyStatus, publishAt: s2.publishAt }, 1);
ra({ ok: true, hoan: true, cu: st.publishAt, privacy: s2.privacyStatus, publishAt: s2.publishAt ?? null });
