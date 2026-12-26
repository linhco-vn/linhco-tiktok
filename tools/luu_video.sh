#!/usr/bin/env bash
# Lưu video vừa dựng vào GitHub Release để lệnh tự đăng (dang-bai.yml) lấy được.
#   Video ngày:  tag dang-YYYY-MM-DD, tệp ngay.mp4 + ngay.txt (mô tả) + ngay-yt.json (tiêu đề/mô tả/thẻ YouTube)
#   Video lễ:    tag dang-YYYY-MM-DD, tệp le.mp4 + le.txt
#   Bản TikTok riêng: tag dang-YYYY-MM-DD, tệp tt.mp4 + tt-kb.txt (chỉ gửi Gmail TikTok; YouTube, Facebook vẫn dùng ngay.mp4)
#   Video chủ đề: tag chu-de-<mã>, tệp video.mp4 + video.txt
#   Kèm <ten>-kb.txt (kịch bản gửi Gmail): gui-tiktok.yml gửi thư TikTok lúc 18:00 hôm trước ngày đăng.
# Dùng: tools/luu_video.sh <thư mục out> (đọc linhco-*.mp4 và script.json trong đó)
set -euo pipefail
dir="$1"
shopt -s nullglob
for f in "$dir"/linhco-*.mp4; do
  stem=$(basename "$f" .mp4); stem=${stem#linhco-}
  case "$stem" in
    chu-de-*) tag="$stem"; ten=video; tieu="Video chủ đề ${stem#chu-de-}" ;;
    le-*) tag="dang-${stem#le-}"; ten=le; tieu="Video ${stem#le-}" ;;
    tt-*) tag="dang-${stem#tt-}"; ten=tt; tieu="Video ${stem#tt-}" ;;
    *) tag="dang-$stem"; ten=ngay; tieu="Video $stem" ;;
  esac
  tmp=$(mktemp -d)
  cp "$f" "$tmp/$ten.mp4"
  python3 -c 'import json,sys; print(json.load(open(sys.argv[1], encoding="utf-8"))["caption"])' "$dir/script.json" > "$tmp/$ten.txt"
  if ! gh release view "$tag" >/dev/null 2>&1; then
    gh release create "$tag" --title "$tieu" --notes "Video Linh Cơ để tự đăng Facebook, Instagram, Threads. Tự xóa sau khoảng 2 tuần." --prerelease --latest=false >/dev/null
  fi
  python3 -c 'import json,sys; json.dump(json.load(open(sys.argv[1], encoding="utf-8")).get("youtube") or {}, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False)' "$dir/script.json" "$tmp/$ten-yt.json"
  if gh release view "$tag" --json assets -q '.assets[].name' | grep -qx "hen-$ten.json"; then
    echo "::warning::$tag/$ten đã hẹn giờ trên YouTube, Facebook bằng video cũ. Muốn thay: xóa bài hẹn giờ cũ, xóa hen-$ten.json và bỏ yt,fb khỏi xong-$ten.txt."
  fi
  kb=()
  if [ -f "$dir/kich-ban.txt" ]; then cp "$dir/kich-ban.txt" "$tmp/$ten-kb.txt"; kb=("$tmp/$ten-kb.txt"); fi
  gh release upload "$tag" "$tmp/$ten.mp4" "$tmp/$ten.txt" "$tmp/$ten-yt.json" "${kb[@]}" --clobber
  echo "Đã lưu $ten.mp4 vào $tag"
done
