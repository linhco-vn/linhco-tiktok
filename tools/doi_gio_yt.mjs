// Dời giờ công chiếu của video YouTube đã hẹn (còn riêng tư, chưa tới giờ). Không in token.
// Dùng: node tools/doi_gio_yt.mjs <mã video> <giờ mới ISO, vd 2026-12-24T00:00:00+07:00>
// Biến môi trường: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
const [id, moi] = process.argv.slice(2);
if (!/^[A-Za-z0-9_-]{11}$/.test(id || "") || isNaN(Date.parse(moi || ""))) { console.error("Cần mã video và giờ mới"); process.exit(2); }
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }) })).json();
if (!tok.access_token) { console.error("Không lấy được quyền YouTube"); process.exit(1); }
const H = { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/json" };
const g = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=status&id=${id}`, { headers: H })).json();
const st = g.items?.[0]?.status;
if (!st) { console.error(`Không thấy video ${id}`); process.exit(1); }
if (st.privacyStatus !== "private" || !st.publishAt || Date.parse(st.publishAt) <= Date.now()) { console.log(JSON.stringify({ id, bo_qua: "không còn là video hẹn giờ", privacy: st.privacyStatus, publishAt: st.publishAt })); process.exit(0); }
const than = { id, status: { privacyStatus: "private", publishAt: new Date(moi).toISOString(), license: st.license, embeddable: st.embeddable, publicStatsViewable: st.publicStatsViewable, selfDeclaredMadeForKids: st.selfDeclaredMadeForKids ?? false, ...(st.containsSyntheticMedia !== undefined ? { containsSyntheticMedia: st.containsSyntheticMedia } : {}) } };
const r = await fetch("https://www.googleapis.com/youtube/v3/videos?part=status", { method: "PUT", headers: H, body: JSON.stringify(than) });
const j = await r.json().catch(() => ({}));
if (!r.ok) { console.error(`YouTube: ${j.error?.message || r.status}`); process.exit(1); }
console.log(JSON.stringify({ id, ok: true, cu: st.publishAt, moi: j.status?.publishAt }));
