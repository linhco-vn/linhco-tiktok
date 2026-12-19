// Kiểm tra token mạng xã hội trong Secrets: thuộc tài khoản/trang nào, quyền gì, còn hạn bao lâu.
// KHÔNG in token ra nhật ký (repo công khai).
const G = "https://graph.facebook.com/v23.0";
const j = async (u) => { const r = await fetch(u); return r.json(); };
const han = (s) => (!s ? "không hết hạn" : `${new Date(s * 1000).toISOString().slice(0, 10)} (còn ${Math.round((s * 1000 - Date.now()) / 864e5)} ngày)`);
const out = [];

const fb = process.env.FB_PAGE_TOKEN, fbId = process.env.FB_PAGE_ID;
if (!fb) out.push("Facebook: CHƯA có FB_PAGE_TOKEN");
else {
  const me = await j(`${G}/me?fields=id,name,category&access_token=${fb}`);
  const dbg = (await j(`${G}/debug_token?input_token=${fb}&access_token=${fb}`)).data || {};
  if (me.error) out.push(`Facebook: token LỖI – ${me.error.message}`);
  else {
    out.push(`Facebook: token của "${me.name}" (id ${me.id}${me.category ? ", " + me.category : ""})`);
    out.push(`  Loại: ${dbg.type || "?"} · hạn: ${han(dbg.expires_at)} · hạn quyền dữ liệu: ${han(dbg.data_access_expires_at)}`);
    out.push(`  Quyền: ${(dbg.scopes || []).join(", ") || "?"}`);
    out.push(`  Đăng bài được: ${["pages_manage_posts", "pages_read_engagement"].every((s) => (dbg.scopes || []).includes(s)) ? "có" : "THIẾU quyền pages_manage_posts/pages_read_engagement"}`);
    if (dbg.type === "USER") out.push("  ⚠️ Đây là token TÀI KHOẢN CÁ NHÂN, không phải token Trang.");
    if (fbId) out.push(`  FB_PAGE_ID ${fbId === me.id ? "khớp" : "KHÔNG khớp"} với trang của token`);
    else out.push("  Chưa có FB_PAGE_ID");
  }
}
const ig = process.env.IG_TOKEN;
if (!ig) out.push("Instagram: chưa có IG_TOKEN");
else {
  const me = await j(`https://graph.instagram.com/me?fields=user_id,username,account_type&access_token=${ig}`);
  out.push(me.error ? `Instagram: token LỖI – ${me.error.message}` : `Instagram: @${me.username} (${me.account_type})`);
}
const th = process.env.THREADS_TOKEN;
if (!th) out.push("Threads: chưa có THREADS_TOKEN");
else {
  const me = await j(`https://graph.threads.net/v1.0/me?fields=id,username&access_token=${th}`);
  out.push(me.error ? `Threads: token LỖI – ${me.error.message}` : `Threads: @${me.username}`);
}
console.log(out.join("\n"));
