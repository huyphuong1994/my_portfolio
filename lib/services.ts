import { experiences } from "@/lib/data";
import type { FaqItem, Service } from "@/types";

const [caro, vccorp, paditech] = experiences;

/** Câu hỏi áp dụng cho mọi dịch vụ, hiển thị sau câu hỏi riêng của từng trang. */
export const commonFaq: FaqItem[] = [
  {
    question: {
      vi: "Làm sao để bắt đầu và nhận báo giá?",
      en: "How do I get started and get a quote?",
    },
    answer: {
      vi: "Gửi yêu cầu qua form liên hệ, email hoặc gọi/Zalo số 0395765120. Tôi phản hồi trong vòng 24h làm việc và báo giá theo phạm vi công việc cụ thể.",
      en: "Send a request through the contact form, by email, or by phone or Zalo at +84 395 765 120. I reply within 24 working hours and quote based on the actual scope of work.",
    },
  },
  {
    question: {
      vi: "Có nhận khách ở tỉnh khác hoặc nước ngoài không?",
      en: "Do you work with clients outside Hanoi or outside Vietnam?",
    },
    answer: {
      vi: "Có. Tôi ở Hà Nội và làm việc remote với khách hàng trong nước lẫn quốc tế, bằng tiếng Việt hoặc tiếng Anh.",
      en: "Yes. I'm based in Hanoi and work remotely with clients in Vietnam and abroad, in Vietnamese or English.",
    },
  },
];

/**
 * Nội dung các trang dịch vụ. Chỉ dùng thông tin đã công khai trong portfolio
 * và llms.txt; phần `proof` tham chiếu thẳng tới dữ liệu kinh nghiệm để số liệu
 * luôn khớp với trang chủ. Riêng dịch vụ mobile, `proof` lấy từ dự án Sổ Thu Chi
 * vì các vị trí đã làm chưa có thành tích về app.
 *
 * Câu trả lời trong `faq` viết đủ ý và nhắc lại số liệu để mỗi câu đứng độc lập
 * được, nên khi đổi số liệu ở lib/data.ts cần sửa cả ở đây.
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
    projectSlugs: ["golf-platform", "my-wedding", "toolnest"],
    stack: [
      "Next.js",
      "React",
      "Vue.js",
      "Nuxt.js",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
    ],
    faq: [
      {
        question: {
          vi: "Có làm cả frontend và backend không?",
          en: "Do you handle both frontend and backend?",
        },
        answer: {
          vi: "Có. Tôi nhận trọn website từ giao diện đến backend, dùng Next.js, React, Vue.js hoặc Nuxt.js cho frontend và Laravel, Golang hoặc Python cho backend.",
          en: "Yes. I take on the whole website from interface to backend, using Next.js, React, Vue.js or Nuxt.js on the frontend and Laravel, Go or Python on the backend.",
        },
      },
      {
        question: {
          vi: "Website có được tối ưu SEO và tốc độ không?",
          en: "Is the website optimized for SEO and speed?",
        },
        answer: {
          vi: "Có. SEO, Core Web Vitals và bảo mật được tính ngay từ khi xây dựng. Ở PADITECH, tôi tham gia tối ưu SEO và hiệu năng, nâng điểm PageSpeed trung bình từ 45 lên 92.",
          en: "Yes. SEO, Core Web Vitals and security are built in from the start. At PADITECH, my SEO and performance work raised the average PageSpeed score from 45 to 92.",
        },
      },
      {
        question: {
          vi: "Có làm website nhiều ngôn ngữ không?",
          en: "Can you build multilingual websites?",
        },
        answer: {
          vi: "Có. ToolNest chạy ba ngôn ngữ là tiếng Việt, tiếng Anh và tiếng Trung, còn portfolio này có hai bản tiếng Việt và tiếng Anh.",
          en: "Yes. ToolNest runs in Vietnamese, English and Chinese, and this portfolio has Vietnamese and English versions.",
        },
      },
    ],
  },
  {
    key: "mobile",
    slug: { vi: "phat-trien-app-di-dong", en: "mobile-app-development" },
    serviceType: "Mobile App Development",
    name: {
      vi: "Phát triển App Di động theo yêu cầu",
      en: "Custom Mobile App Development",
    },
    summary: {
      vi: "App iOS native bằng Swift, app đa nền tảng bằng React Native hoặc Flutter, kèm backend và đưa app lên store.",
      en: "Native iOS apps in Swift, cross-platform apps with React Native or Flutter, plus the backend and store release.",
    },
    metaTitle: {
      vi: "Phát triển app di động iOS & Android theo yêu cầu",
      en: "Custom iOS & Android App Development",
    },
    metaDescription: {
      vi: "Nhận làm app di động theo yêu cầu: iOS native với Swift, đa nền tảng iOS và Android với React Native hoặc Flutter, kèm backend và đưa app lên store.",
      en: "Custom mobile apps: native iOS with Swift, cross-platform iOS and Android with React Native or Flutter, plus the backend, data sync and store release.",
    },
    intro: {
      vi: "Nhận làm app di động cho doanh nghiệp, startup và cá nhân: iOS native bằng Swift, hoặc đa nền tảng iOS và Android bằng React Native, Flutter. Tôi đã tự xây và đưa Sổ Thu Chi lên App Store, từ giao diện SwiftUI, widget, mua trong app đến backend đồng bộ bằng Golang, nên có thể nhận trọn gói cả app lẫn server.",
      en: "I build mobile apps for businesses, startups and individuals: native iOS with Swift, or cross-platform iOS and Android with React Native or Flutter. I built Sổ Thu Chi and shipped it to the App Store myself, from the SwiftUI interface, widgets and in-app purchase to the Go sync backend, so I can take on both the app and the server.",
    },
    scope: [
      {
        vi: "App iOS native với Swift, SwiftUI",
        en: "Native iOS apps with Swift and SwiftUI",
      },
      {
        vi: "App đa nền tảng iOS và Android với React Native hoặc Flutter",
        en: "Cross-platform iOS and Android apps with React Native or Flutter",
      },
      {
        vi: "Backend, REST API và đồng bộ dữ liệu cho app",
        en: "Backend, REST APIs and data sync for your app",
      },
      {
        vi: "Widget, thông báo, mua trong app và quảng cáo",
        en: "Widgets, notifications, in-app purchases and ads",
      },
      {
        vi: "Đưa app lên App Store và Google Play",
        en: "Publishing to the App Store and Google Play",
      },
    ],
    audience: [
      {
        vi: "Doanh nghiệp cần app cho khách hàng hoặc nhân viên",
        en: "Businesses that need an app for customers or staff",
      },
      {
        vi: "Startup cần MVP nhanh trên cả iOS và Android",
        en: "Startups that need a fast MVP on both iOS and Android",
      },
      {
        vi: "Cá nhân có ý tưởng app muốn đưa lên store",
        en: "Individuals with an app idea they want on the stores",
      },
      {
        vi: "Khách hàng quốc tế tìm developer tại Việt Nam",
        en: "International clients looking for a developer in Vietnam",
      },
    ],
    proof: [
      {
        vi: "Một mình xây và phát hành Sổ Thu Chi trên App Store, từ app iOS đến backend.",
        en: "Built and released Sổ Thu Chi on the App Store solo, from the iOS app to the backend.",
      },
      {
        vi: "Kiến trúc local-first: SQLite trên máy, đồng bộ nhiều thiết bị qua API Golang và PostgreSQL.",
        en: "Local-first architecture: on-device SQLite with multi-device sync through a Go and PostgreSQL API.",
      },
      {
        vi: "Tích hợp WidgetKit, in-app purchase, quảng cáo AdMob và đăng nhập bằng Apple.",
        en: "Integrated WidgetKit, in-app purchase, AdMob ads and Sign in with Apple.",
      },
    ],
    projectSlugs: ["so-thu-chi"],
    stack: [
      "Swift",
      "SwiftUI",
      "React Native",
      "Flutter",
      "Golang",
      "PostgreSQL",
    ],
    faq: [
      {
        question: {
          vi: "Nên làm app native hay đa nền tảng?",
          en: "Should my app be native or cross-platform?",
        },
        answer: {
          vi: "Tôi làm được cả hai. App chỉ cho iPhone, cần widget hoặc tính năng sâu của iOS thì nên làm native bằng Swift và SwiftUI. Cần cả iOS lẫn Android thì dùng React Native hoặc Flutter.",
          en: "I build both. For an iPhone-only app that needs widgets or deep iOS features, native Swift and SwiftUI is the better fit. For both iOS and Android, I use React Native or Flutter.",
        },
      },
      {
        question: {
          vi: "Có làm luôn backend cho app không?",
          en: "Do you build the backend for the app too?",
        },
        answer: {
          vi: "Có. Với Sổ Thu Chi, tôi tự xây cả app iOS lẫn backend đồng bộ nhiều thiết bị bằng Golang và PostgreSQL.",
          en: "Yes. For Sổ Thu Chi, I built both the iOS app and the multi-device sync backend with Go and PostgreSQL.",
        },
      },
      {
        question: {
          vi: "Có hỗ trợ đưa app lên App Store và Google Play không?",
          en: "Can you publish the app to the App Store and Google Play?",
        },
        answer: {
          vi: "Có, việc phát hành lên store nằm trong phạm vi dịch vụ. Sổ Thu Chi là app tôi đã tự phát hành trên App Store.",
          en: "Yes, store release is part of the service. Sổ Thu Chi is an app I released on the App Store myself.",
        },
      },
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
    projectSlugs: ["golf-platform", "grid-bot-trading", "toolnest"],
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
    faq: [
      {
        question: {
          vi: "Có nhận hệ thống đang chạy, không phải làm mới từ đầu không?",
          en: "Do you take on existing systems, not just new builds?",
        },
        answer: {
          vi: "Có. Tôi nhận migration hệ thống legacy, refactor và tối ưu codebase cũ. Ở VCCorp, tôi migrate hệ thống PHP legacy sang Laravel và Vue.js, giảm 60% thời gian phát triển tính năng mới.",
          en: "Yes. I handle legacy migrations, refactoring and tuning of existing codebases. At VCCorp, I migrated a legacy PHP stack to Laravel and Vue.js, cutting feature lead time by 60%.",
        },
      },
      {
        question: {
          vi: "Đã làm hệ thống quy mô lớn chưa?",
          en: "Have you worked on large-scale systems?",
        },
        answer: {
          vi: "Rồi. Tôi đã xây và bảo trì nền tảng e-commerce B2B với hơn 1 triệu SKU, và thiết kế kiến trúc microservices Golang + Kafka giúp giảm 40% thời gian xử lý.",
          en: "Yes. I built and maintained a B2B e-commerce platform with over 1 million SKUs, and designed a Go and Kafka microservices architecture that cut processing time by 40%.",
        },
      },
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
    faq: [
      {
        question: {
          vi: "Có tích hợp AI vào sản phẩm đang chạy được không?",
          en: "Can you add AI to a product that's already live?",
        },
        answer: {
          vi: "Được. Dịch vụ này tập trung vào việc thêm chatbot, AI agent, tìm kiếm thông minh hoặc automation workflow vào sản phẩm có sẵn.",
          en: "Yes. This service focuses on adding chatbots, AI agents, intelligent search or automation workflows to existing products.",
        },
      },
      {
        question: {
          vi: "Dùng mô hình AI nào?",
          en: "Which AI models do you work with?",
        },
        answer: {
          vi: "Tôi tích hợp OpenAI, Claude và Gemini, chọn theo bài toán của từng sản phẩm.",
          en: "I integrate OpenAI, Claude and Gemini, choosing based on what each product needs.",
        },
      },
      {
        question: {
          vi: "Đã đưa AI vào công việc thực tế chưa?",
          en: "Have you used AI in real work?",
        },
        answer: {
          vi: "Rồi. Tôi đã tích hợp AI vào quy trình code review, tiết kiệm khoảng 8 giờ mỗi người mỗi tuần. Grid Bot Trading cũng có AI phân tích thị trường.",
          en: "Yes. I integrated AI into a code review workflow, saving about 8 hours per developer each week. Grid Bot Trading also includes AI market analysis.",
        },
      },
    ],
  },
];
