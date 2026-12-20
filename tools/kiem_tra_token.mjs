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
  // Token Facebook (EAA…, System User / Unified login): Instagram đi qua Trang Facebook đã liên kết.
  const me = await j(`${G}/me?fields=id,name&access_token=${ig}`);
  const dr = await j(`${G}/debug_token?input_token=${ig}&access_token=${ig}`);
  const dbg = dr.data || {};
  if (dr.error) out.push(`  (debug_token báo: ${dr.error.message})`);
  const pm = await j(`${G}/me/permissions?access_token=${ig}`);
  const sc = dbg.scopes || (pm.data || []).filter((x) => x.status === "granted").map((x) => x.permission);
  if (pm.error) out.push(`  (me/permissions báo: ${pm.error.message})`);
  const ac = await j(`${G}/me/accounts?fields=name,instagram_business_account{username}&access_token=${ig}`);
  out.push(ac.error ? `  Trang token quản lý: LỖI – ${ac.error.message}` : `  Trang token quản lý: ${(ac.data || []).map((x) => `"${x.name}"${x.instagram_business_account ? ` → IG @${x.instagram_business_account.username}` : ""}`).join(", ") || "KHÔNG có trang nào"}`);
  out.push(me.error ? `Instagram: /me LỖI – ${me.error.message}` : `Instagram: token của "${me.name}" (id ***)`);
  out.push(`  debug_token: ${dbg.is_valid === undefined ? "không đọc được" : dbg.is_valid ? "còn hiệu lực" : "HẾT HIỆU LỰC"} · loại ${dbg.type || "?"} · hạn: ${han(dbg.expires_at)}`);
  out.push(`  Quyền: ${sc.join(", ") || "?"}`);
  for (const q of ["instagram_basic", "instagram_content_publish"]) out.push(`  ${q}: ${sc.includes(q) ? "có" : "THIẾU"}`);
  if (fbId && fb) {
    // Lấy mã Instagram qua Trang bằng token Trang (có pages_read_engagement), rồi thử token Instagram trên mã đó.
    const pg = await j(`${G}/${fbId}?fields=instagram_business_account{id,username}&access_token=${fb}`);
    if (pg.instagram_business_account) {
      const t = await j(`${G}/${pg.instagram_business_account.id}?fields=username&access_token=${ig}`);
      out.push(t.error ? `  Token Instagram đọc tài khoản IG: LỖI – ${t.error.message}` : `  Token Instagram đọc tài khoản IG: được (@${t.username})`);
    }
  }
  if (fbId) {
    const pg = await j(`${G}/${fbId}?fields=instagram_business_account{id,username}&access_token=${ig}`);
    const acc = pg.instagram_business_account;
    if (pg.error) out.push(`  Lấy Instagram qua Trang: LỖI – ${pg.error.message}`);
    else if (!acc) out.push("  Trang chưa trả về instagram_business_account (chưa liên kết hoặc token thiếu quyền với Trang)");
    else {
      out.push(`  Instagram liên kết với Trang: @${acc.username || "?"} (có id)`);
      const lim = await j(`${G}/${acc.id}/content_publishing_limit?fields=quota_usage,config&access_token=${ig}`);
      out.push(lim.error ? `  Quyền đăng bài: LỖI – ${lim.error.message}` : `  Quyền đăng bài: có (đã dùng ${lim.data?.[0]?.quota_usage ?? 0}/${lim.data?.[0]?.config?.quota_total ?? "?"} bài trong 24 giờ)`);
    }
  } else out.push("  Chưa có FB_PAGE_ID để tìm Instagram qua Trang");
}
const th = process.env.THREADS_TOKEN;
if (!th) out.push("Threads: chưa có THREADS_TOKEN");
else {
  const me = await j(`https://graph.threads.net/v1.0/me?fields=id,username&access_token=${th}`);
  out.push(me.error ? `Threads: token LỖI – ${me.error.message}` : `Threads: @${me.username}`);
  if (!me.error) {
    const lim = await j(`https://graph.threads.net/v1.0/${me.id}/threads_publishing_limit?fields=quota_usage,config&access_token=${th}`);
    out.push(lim.error ? `  Quyền đăng bài: LỖI – ${lim.error.message}` : `  Quyền đăng bài: có (đã dùng ${lim.data?.[0]?.quota_usage ?? 0}/${lim.data?.[0]?.config?.quota_total ?? "?"} bài trong 24 giờ)`);
    const rf = await j(`https://graph.threads.net/refresh_access_token?grant_type=th_refresh_token&access_token=${th}`);
    if (!rf.error) out.push(`  Token dài hạn: có, gia hạn được (mỗi lần thêm ${Math.round(rf.expires_in / 86400)} ngày)`);
    else {
      out.push(`  Token dài hạn: chưa (${rf.error.message})`);
      if (process.env.THREADS_APP_SECRET) {
        const ex = await j(`https://graph.threads.net/access_token?grant_type=th_exchange_token&client_secret=${process.env.THREADS_APP_SECRET}&access_token=${th}`);
        out.push(ex.error ? `  Đổi sang token dài hạn: LỖI – ${ex.error.message}` : "  Đổi sang token dài hạn: ĐƯỢC (cần lưu token mới)");
      } else out.push("  Chưa có THREADS_APP_SECRET để đổi sang token dài hạn");
    }
  }
}
console.log(out.join("\n"));

// ---------- YouTube ----------
{
  const { YT_CLIENT_ID: id, YT_CLIENT_SECRET: sec, YT_REFRESH_TOKEN: rt } = process.env;
  const thieu = ["YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"].filter((k) => !process.env[k]);
  if (thieu.length) console.log(`YouTube: chưa có ${thieu.join(", ")}`);
  else {
    const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: id, client_secret: sec, refresh_token: rt, grant_type: "refresh_token" }) }).then((x) => x.json());
    if (r.error) console.log(`YouTube: đổi refresh token LỖI – ${r.error}: ${r.error_description || ""}`);
    else {
      console.log(`YouTube: refresh token dùng được · quyền: ${r.scope}`);
      const c = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", { headers: { Authorization: `Bearer ${r.access_token}` } }).then((x) => x.json());
      if (c.error) console.log(`  Tên kênh: không đọc được (${c.error.message}) – bình thường nếu chỉ có quyền youtube.upload`);
      else console.log(`  Kênh: ${(c.items || []).map((x) => x.snippet.title).join(", ") || "không có kênh"}`);
    }
  }
}
