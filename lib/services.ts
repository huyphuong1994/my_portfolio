import { experiences } from "@/lib/data";
import type { Service } from "@/types";

const [caro, vccorp, paditech] = experiences;

/**
 * Nội dung các trang dịch vụ. Chỉ dùng thông tin đã công khai trong portfolio
 * và llms.txt; phần `proof` tham chiếu thẳng tới dữ liệu kinh nghiệm để số liệu
 * luôn khớp với trang chủ.
 */
export const services: Service[] = [
  {
    key: "web",
    slug: { vi: "thiet-ke-website", en: "web-development" },
    serviceType: "Web Development",
    name: {
      vi: "Thiết kế & phát triển Website theo yêu cầu",
      en: "Custom Website Design & Development",
    },
    summary: {
      vi: "Landing page, web bán hàng, CMS và hệ thống quản trị nội bộ, tối ưu sẵn SEO, tốc độ và bảo mật.",
      en: "Landing pages, online stores, CMS and internal admin systems, built for SEO, speed and security.",
    },
    metaTitle: {
      vi: "Thiết kế website theo yêu cầu cho doanh nghiệp",
      en: "Custom Website Development for Businesses",
    },
    metaDescription: {
      vi: "Nhận làm website cho doanh nghiệp, startup và cá nhân: landing page, web bán hàng, CMS, hệ thống quản trị nội bộ. Tối ưu SEO, tốc độ và bảo mật.",
      en: "Custom websites for businesses, startups and individuals: landing pages, online stores, CMS and internal admin systems, built for SEO, speed and security.",
    },
    intro: {
      vi: "Nhận làm website cho doanh nghiệp, startup và cá nhân, từ landing page, web bán hàng đến CMS và hệ thống quản trị nội bộ. Với hơn 7 năm làm full-stack, tôi xử lý cả frontend lẫn backend, tối ưu SEO, tốc độ và bảo mật ngay từ khi xây dựng.",
      en: "I build websites for businesses, startups and individuals, from landing pages and online stores to CMS and internal admin systems. With 7+ years of full-stack work, I handle both frontend and backend, with SEO, speed and security built in from the start.",
    },
    scope: [
      {
        vi: "Thiết kế và phát triển landing page, web bán hàng, web doanh nghiệp",
        en: "Design and development of landing pages, online stores and company websites",
      },
      {
        vi: "Hệ thống CMS, web admin quản trị nội bộ",
        en: "CMS platforms and internal admin dashboards",
      },
      {
        vi: "Tối ưu SEO, Core Web Vitals và hiệu năng",
        en: "SEO, Core Web Vitals and performance tuning",
      },
      {
        vi: "Responsive, đa ngôn ngữ, bảo mật chuẩn OWASP",
        en: "Responsive, multilingual builds that follow OWASP security practices",
      },
    ],
    audience: [
      {
        vi: "Doanh nghiệp cần website hoặc hệ thống quản trị nội bộ",
        en: "Businesses that need a website or an internal admin system",
      },
      {
        vi: "Cá nhân cần landing page, portfolio, blog chuyên nghiệp",
        en: "Individuals who need a professional landing page, portfolio or blog",
      },
      {
        vi: "Khách hàng quốc tế tìm developer tại Việt Nam",
        en: "International clients looking for a developer in Vietnam",
      },
    ],
    proof: [paditech.highlights[0], paditech.highlights[1], vccorp.highlights[0]],
    projectSlugs: ["golf-platform", "my-wedding"],
    stack: [
      "Next.js",
      "React",
      "Vue.js",
      "Nuxt.js",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
    ],
  },
  {
    key: "software",
    slug: { vi: "phat-trien-phan-mem", en: "software-development" },
    serviceType: "Software Development",
    name: {
      vi: "Phát triển Phần mềm & SaaS theo yêu cầu",
      en: "Custom Software & SaaS Development",
    },
    summary: {
      vi: "SaaS, ứng dụng nội bộ, microservices và API, kể cả migration hệ thống legacy.",
      en: "SaaS products, internal tools, microservices and APIs, including legacy migrations.",
    },
    metaTitle: {
      vi: "Phát triển phần mềm & SaaS theo yêu cầu",
      en: "Custom Software & SaaS Development",
    },
    metaDescription: {
      vi: "Xây dựng phần mềm SaaS, ứng dụng nội bộ, microservices và REST/GraphQL API theo yêu cầu. Nhận migration hệ thống legacy và tối ưu hiệu năng.",
      en: "Custom SaaS products, internal applications, microservices and REST/GraphQL APIs, plus legacy system migration and performance tuning.",
    },
    intro: {
      vi: "Xây dựng phần mềm SaaS, ứng dụng nội bộ và hệ thống backend theo yêu cầu. Tôi đã làm việc với microservices Golang và Kafka, nền tảng e-commerce B2B quy mô lớn, và migrate hệ thống PHP legacy, nên có thể nhận cả dự án mới lẫn codebase đang chạy.",
      en: "I build SaaS products, internal applications and backend systems to spec. My work spans Go and Kafka microservices, large-scale B2B e-commerce and legacy PHP migrations, so I can take on new builds as well as codebases already in production.",
    },
    scope: [
      {
        vi: "Xây dựng SaaS và ứng dụng web phức tạp",
        en: "SaaS products and complex web applications",
      },
      {
        vi: "Microservices, REST API, GraphQL API",
        en: "Microservices, REST APIs and GraphQL APIs",
      },
      {
        vi: "Migration hệ thống legacy",
        en: "Legacy system migration",
      },
      {
        vi: "Refactor và tối ưu codebase cũ",
        en: "Refactoring and optimizing existing codebases",
      },
    ],
    audience: [
      {
        vi: "Doanh nghiệp cần phần mềm quản trị, hệ thống nội bộ",
        en: "Businesses that need management software or internal systems",
      },
      {
        vi: "Startup cần MVP nhanh, kiến trúc mở rộng tốt",
        en: "Startups that need a fast MVP on an architecture that scales",
      },
      {
        vi: "Khách hàng quốc tế tìm developer tại Việt Nam",
        en: "International clients looking for a developer in Vietnam",
      },
    ],
    proof: [caro.highlights[1], vccorp.highlights[1], vccorp.highlights[2]],
    projectSlugs: ["golf-platform", "grid-bot-trading"],
    stack: [
      "Golang",
      "Python",
      "Node.js",
      "PHP / Laravel",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    key: "ai",
    slug: { vi: "tich-hop-ai", en: "ai-integration" },
    serviceType: "AI Integration",
    name: {
      vi: "Tích hợp AI & Automation",
      en: "AI Integration & Automation",
    },
    summary: {
      vi: "Chatbot, AI agent và automation workflow với OpenAI, Claude, Gemini cho sản phẩm có sẵn.",
      en: "Chatbots, AI agents and automation workflows with OpenAI, Claude and Gemini for existing products.",
    },
    metaTitle: {
      vi: "Tích hợp AI vào website & phần mềm",
      en: "AI Integration for Websites & Software",
    },
    metaDescription: {
      vi: "Tích hợp OpenAI, Claude, Gemini vào sản phẩm có sẵn: chatbot, AI agent, automation workflow, tạo nội dung và tìm kiếm thông minh.",
      en: "Add OpenAI, Claude or Gemini to your product: chatbots, AI agents, automation workflows, content generation and intelligent search.",
    },
    intro: {
      vi: "Tích hợp OpenAI, Claude hoặc Gemini vào sản phẩm của bạn: chatbot, AI agent, automation workflow, tạo nội dung và tìm kiếm thông minh. Tôi dùng AI hằng ngày trong công việc phát triển phần mềm, và đã đưa AI vào cả quy trình code review lẫn sản phẩm thật.",
      en: "I add OpenAI, Claude or Gemini to your product: chatbots, AI agents, automation workflows, content generation and intelligent search. I use AI every day in software development, and have brought it into both code review workflows and shipped products.",
    },
    scope: [
      {
        vi: "Chatbot, AI agent với OpenAI / Claude / Gemini",
        en: "Chatbots and AI agents with OpenAI, Claude or Gemini",
      },
      {
        vi: "Automation workflow, tìm kiếm thông minh",
        en: "Automation workflows and intelligent search",
      },
      {
        vi: "Tạo nội dung tự động, AI-assisted code review",
        en: "Content generation and AI-assisted code review",
      },
      {
        vi: "Prompt engineering",
        en: "Prompt engineering",
      },
    ],
    audience: [
      {
        vi: "Công ty muốn tích hợp AI vào sản phẩm có sẵn",
        en: "Companies that want to add AI to an existing product",
      },
      {
        vi: "Startup cần MVP nhanh, kiến trúc mở rộng tốt",
        en: "Startups that need a fast MVP on an architecture that scales",
      },
    ],
    proof: [caro.highlights[2]],
    projectSlugs: ["grid-bot-trading"],
    stack: ["OpenAI API", "Claude", "Python", "Prompt Engineering"],
  },
];
