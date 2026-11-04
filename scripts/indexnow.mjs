/**
 * Báo cho IndexNow (Bing và các công cụ tham gia) các URL trong sitemap đang chạy.
 * Chạy sau khi deploy xong: npm run indexnow
 * Key không phải bí mật: IndexNow xác thực bằng file public/<key>.txt trên site.
 */

const SITE_URL = "https://huyphuong.dev";
const KEY = "1e643580ea7f48638ac501ae1fc2625e";

const sitemap = await fetch(`${SITE_URL}/sitemap.xml`);
if (!sitemap.ok) {
  throw new Error(`Không đọc được sitemap: HTTP ${sitemap.status}`);
}

const xml = await sitemap.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  }),
});

// 200 là đã nhận, 202 là đã nhận và đang chờ xác thực key.
if (!response.ok) {
  throw new Error(`IndexNow từ chối: HTTP ${response.status} ${await response.text()}`);
}

console.log(`Đã gửi ${urlList.length} URL, HTTP ${response.status}.`);
