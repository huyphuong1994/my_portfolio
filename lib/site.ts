/**
 * Single source of truth for the site's canonical URL.
 * Set NEXT_PUBLIC_SITE_URL on Vercel after the custom domain is live.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://huyphuong.dev";

/**
 * Ngày sửa nội dung đáng kể gần nhất (ISO 8601) — cập nhật tay khi đổi nội dung.
 * Không dùng thời điểm build: Google chỉ tin `lastmod` khi nó phản ánh đúng
 * thay đổi thật, còn deploy lại mà nội dung không đổi thì không được tính.
 */
export const SITE_LAST_MODIFIED = "2026-11-27";
