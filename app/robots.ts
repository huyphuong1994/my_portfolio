import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const DISALLOWED_PATHS = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Mặc định: cho phép mọi bot crawl toàn bộ site, chặn API.
      { userAgent: "*", allow: "/", disallow: DISALLOWED_PATHS },

      // Khai báo tường minh các AI crawler để thể hiện rõ ý định cho phép.
      // Bot khớp nhóm riêng sẽ bỏ qua nhóm "*", nên phải lặp lại disallow.
      {
        userAgent: [
          "OAI-SearchBot", // Hiển thị trong kết quả ChatGPT Search
          "ChatGPT-User", // ChatGPT mở trang theo yêu cầu người dùng
          "GPTBot", // Huấn luyện mô hình OpenAI
          "Claude-SearchBot", // Lập chỉ mục cho tìm kiếm của Claude
          "Claude-User", // Claude mở trang theo yêu cầu người dùng
          "ClaudeBot", // Huấn luyện mô hình Anthropic
          "PerplexityBot", // Lập chỉ mục cho Perplexity
          "Perplexity-User", // Perplexity mở trang theo yêu cầu người dùng
          "Google-Extended", // Huấn luyện và grounding của Gemini, không ảnh hưởng Google Search
          "Applebot-Extended", // Apple Intelligence
          "Bytespider", // ByteDance / Doubao
          "Amazonbot", // Amazon AI
          "CCBot", // Common Crawl, nguồn dữ liệu của nhiều LLM
          "Meta-ExternalAgent", // Meta AI
          "FacebookBot", // Xem trước sản phẩm của Meta
          "DuckAssistBot", // DuckDuckGo AI
          "MistralAI-User", // Mistral
          "YouBot", // You.com
          "cohere-ai", // Cohere
        ],
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
