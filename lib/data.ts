import type {
  Experience,
  HeroStat,
  NavItem,
  Project,
  ProjectCaseStudy,
  Skill,
  Bilingual,
} from "@/types";

/* ============================================================
   Personal info
   ============================================================ */

export const personal = {
  name: "Đào Huy Phương",
  handle: "huyphuong",
  title: {
    vi: "Lập trình viên Full-stack",
    en: "Full-stack Developer",
  } satisfies Bilingual,
  tagline: {
    vi: "Xây dựng sản phẩm web từ backend đến frontend với tốc độ và sự tinh tế.",
    en: "Shipping web products end-to-end — from resilient backends to polished UIs.",
  } satisfies Bilingual,
  bio: {
    vi: "Lập trình viên Full-stack với nhiều năm kinh nghiệm xây dựng các ứng dụng web hiệu năng cao. Thành thạo Python, Golang và PHP phía server; Vue, React và Next.js phía client. Làm app di động với Swift, React Native và Flutter. Luôn cầu tiến, chăm chỉ và không ngừng học hỏi — đặc biệt tận dụng AI để tăng tốc quy trình phát triển, review code và tự động hoá công việc lặp lại.",
    en: "Full-stack engineer with years of hands-on experience shipping high-performance web applications. Comfortable across Python, Go and PHP on the server, and Vue, React and Next.js on the client. Builds mobile apps with Swift, React Native and Flutter. Always curious, always shipping — and leveraging AI heavily to move faster without sacrificing quality.",
  } satisfies Bilingual,
  location: {
    vi: "Hà Nội, Việt Nam",
    en: "Hanoi, Vietnam",
  } satisfies Bilingual,
  email: "huyphuongk57ktb@gmail.com",
  phone: "0395765120",
  phoneE164: "+84395765120",
  github: "https://github.com/huyphuong1994",
  githubHandle: "huyphuong1994",
  linkedin: "https://www.linkedin.com/in/phuong-dao-huy-a8ab99272/",
  available: true,
  // Postal address — dùng cho JSON-LD Person/ProfessionalService.
  // Giữ ở mức quận/phường là đủ để Google chấp nhận, không cần lộ địa chỉ nhà.
  address: {
    streetAddress: "Phường Cầu Giấy",
    addressLocality: "Quận Cầu Giấy",
    addressRegion: "Hà Nội",
    postalCode: "100000",
    addressCountry: "VN",
  },
};

/* ============================================================
   Navigation — rendered as CLI flags in the header
   ============================================================ */

export const navItems: NavItem[] = [
  {
    href: "#about",
    flag: { vi: "--giới-thiệu", en: "--about" },
    label: { vi: "Giới thiệu", en: "About" },
  },
  {
    href: "#skills",
    flag: { vi: "--kỹ-năng", en: "--skills" },
    label: { vi: "Kỹ năng", en: "Skills" },
  },
  {
    href: "#services",
    flag: { vi: "--dịch-vụ", en: "--services" },
    label: { vi: "Dịch vụ", en: "Services" },
  },
  {
    href: "#projects",
    flag: { vi: "--dự-án", en: "--projects" },
    label: { vi: "Dự án", en: "Projects" },
  },
  {
    href: "#experience",
    flag: { vi: "--kinh-nghiệm", en: "--experience" },
    label: { vi: "Kinh nghiệm", en: "Experience" },
  },
  {
    href: "#contact",
    flag: { vi: "--liên-hệ", en: "--contact" },
    label: { vi: "Liên hệ", en: "Contact" },
  },
];

/* ============================================================
   Hero stats — shown as const declarations
   ============================================================ */

export const heroStats: HeroStat[] = [
  { label: "years_of_exp", value: '"7+"', tone: "green" },
  { label: "projects_shipped", value: "26", tone: "amber" },
  { label: "stacks_mastered", value: "15", tone: "blue" },
  { label: "coffee_per_day", value: "Infinity", tone: "purple" },
];

/* ============================================================
   Skills — grouped by category in the SkillsSection tree view
   ============================================================ */

export const skills: Skill[] = [
  // Backend
  { name: "Python", category: "backend", level: 85, years: 2 },
  { name: "Golang", category: "backend", level: 90, years: 4 },
  { name: "PHP / Laravel", category: "backend", level: 92, years: 7 },
  { name: "Node.js", category: "backend", level: 80, years: 2 },
  // { name: "FastAPI", category: "backend", level: 88, years: 3 },

  // Frontend
  { name: "Next.js", category: "frontend", level: 92, years: 4 },
  { name: "React", category: "frontend", level: 90, years: 5 },
  { name: "Vue.js", category: "frontend", level: 92, years: 7 },
  { name: "Nuxt.js", category: "frontend", level: 82, years: 5 },
  { name: "TypeScript", category: "frontend", level: 90, years: 7 },
  { name: "Tailwind CSS", category: "frontend", level: 94, years: 4 },

  // Mobile
  { name: "Swift / SwiftUI", category: "mobile", level: 80, years: 1 },
  { name: "React Native", category: "mobile", level: 75, years: 1 },
  { name: "Flutter", category: "mobile", level: 70, years: 1 },

  // Database
  { name: "PostgreSQL", category: "database", level: 88, years: 1 },
  { name: "MySQL", category: "database", level: 90, years: 7 },
  { name: "Redis", category: "database", level: 82, years: 4 },
  { name: "MongoDB", category: "database", level: 78, years: 3 },

  // DevOps
  { name: "Docker", category: "devops", level: 86, years: 5 },
  { name: "GitHub Actions", category: "devops", level: 84, years: 4 },
  { name: "Linux / Bash", category: "devops", level: 88, years: 7 },
  { name: "Nginx", category: "devops", level: 80, years: 5 },

  // AI
  { name: "OpenAI API", category: "ai", level: 92, years: 2 },
  { name: "Antigravity", category: "ai", level: 80, years: 2 },
  { name: "Claude / Cursor", category: "ai", level: 95, years: 2 },
  { name: "Prompt Engineering", category: "ai", level: 90, years: 2 },
];

/** Pretty labels + emoji-less icons for each skill category. */
export const skillCategoryMeta: Record<
  Skill["category"],
  { label: Bilingual; dir: string }
> = {
  backend: {
    label: { vi: "Backend", en: "Backend" },
    dir: "src/backend/",
  },
  frontend: {
    label: { vi: "Frontend", en: "Frontend" },
    dir: "src/frontend/",
  },
  mobile: {
    label: { vi: "Ứng dụng di động", en: "Mobile" },
    dir: "src/mobile/",
  },
  database: {
    label: { vi: "Cơ sở dữ liệu", en: "Database" },
    dir: "src/database/",
  },
  devops: {
    label: { vi: "DevOps", en: "DevOps" },
    dir: "src/devops/",
  },
  ai: {
    label: { vi: "AI & LLMs", en: "AI & LLMs" },
    dir: "src/ai/",
  },
};

/* ============================================================
   Projects — fake data, user will replace later
   ============================================================ */

export const projects: Project[] = [
  {
    slug: "golf_platform",
    title: "Golf Platform",
    summary: {
      vi: "Hệ thống quản lý toàn diện cho sân golf.",
      en: "A comprehensive management system for golf courses.",
    },
    description: {
      vi: "Hệ thống CMS quản lý sân golf, được nhiều hệ thống golf lớn đang sử dụng như sân Chí Linh, Sam Tuyền Lâm, Hệ thống sân của Vinpearl và nhiều sân khác. " +
          "Booking đặt lịch, GO điều hành flight, caddie, buggy, voucher, tích hợp thanh toán xuất hoá đơn...",
      en: "CMS golf course management system, used by many large golf chains such as Chi Linh Golf Course, Sam Tuyen Lam Golf Course, Vinpearl Golf Courses and many others. " +
          "Features include scheduling, flight operation, caddie and buggy management, voucher management, integrated payment and order processing, etc.",
    },
    tags: ["React.js", "Golang", "MySQL", "Redis", "Docker"],
    role: { vi: "Full-stack Developer", en: "Full-stack Developer" },
    year: "2022",
    status: "shipped",
    liveUrl: "https://vngolf-portal.vnpay.vn",
    githubUrl: "",
    featured: true,
    caseStudy: {
      slug: "golf-platform",
      metaTitle: {
        vi: "Golf Platform: hệ thống quản lý sân golf",
        en: "Golf Platform: Golf Course Management System",
      },
      metaDescription: {
        vi: "Hệ thống CMS quản lý sân golf: booking, điều hành flight, caddie, buggy, voucher, thanh toán và hoá đơn. Xây bằng React.js, Golang, MySQL và Redis.",
        en: "A golf course management CMS covering booking, flight operations, caddies, buggies, vouchers, payments and invoicing. Built with React.js, Golang, MySQL and Redis.",
      },
      features: [
        { vi: "Booking đặt lịch", en: "Tee time booking and scheduling" },
        { vi: "GO điều hành flight", en: "Flight operations for golf operators" },
        { vi: "Quản lý caddie và buggy", en: "Caddie and buggy management" },
        { vi: "Quản lý voucher", en: "Voucher management" },
        {
          vi: "Tích hợp thanh toán và xuất hoá đơn",
          en: "Integrated payments and invoicing",
        },
      ],
    },
  },
  {
    slug: "so_thu_chi",
    title: "Sổ Thu Chi",
    summary: {
      vi: "Ứng dụng iOS quản lý thu chi cá nhân, đã lên App Store.",
      en: "A personal expense tracker for iOS, live on the App Store.",
    },
    description: {
      vi: "Ứng dụng ghi thu chi local-first: dữ liệu nằm ngay trên máy, dùng được không cần tài khoản hay mạng. " +
          "Gõ nhanh kiểu người Việt như “cà phê 45k, taxi 1tr2”, quét hoá đơn, widget, báo cáo, ngân sách và sổ chung gia đình. " +
          "Bản Pro mua một lần, đồng bộ nhiều thiết bị qua backend Golang tự xây.",
      en: "A local-first expense tracker: data stays on the device, and it works without an account or internet. " +
          "Type entries the Vietnamese way, like “cà phê 45k, taxi 1tr2”, scan receipts, and use widgets, reports, budgets and a shared family book. " +
          "Pro is a one-time purchase and syncs devices through a custom Go backend.",
    },
    tags: ["Swift", "SwiftUI", "WidgetKit", "SQLite", "Golang", "PostgreSQL"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "shipped",
    liveUrl:
      "https://apps.apple.com/us/app/s%E1%BB%95-thu-chi-c%C3%A1-nh%C3%A2n-chi-ti%C3%AAu/id6816637768?l=vi",
    liveLabel: { vi: "Tải trên App Store", en: "Get it on the App Store" },
    featured: true,
    caseStudy: {
      slug: "so-thu-chi",
      metaTitle: {
        vi: "Sổ Thu Chi: ứng dụng iOS quản lý thu chi cá nhân",
        en: "Sổ Thu Chi: Personal Expense Tracker for iOS",
      },
      metaDescription: {
        vi: "Ứng dụng iOS quản lý thu chi trên App Store: gõ nhanh, quét hoá đơn, widget, ngân sách, sổ chung gia đình. Xây bằng Swift, SwiftUI, Golang và PostgreSQL.",
        en: "An iOS expense tracker on the App Store with quick entry, receipt scanning, widgets, budgets and shared books. Built with Swift, SwiftUI, Go and PostgreSQL.",
      },
      features: [
        {
          vi: "Gõ nhiều khoản trong một câu, hiểu cách nói tiền của người Việt như 45k, 1tr2, 2 triệu",
          en: "Log several entries in one sentence, with Vietnamese money shorthand like 45k and 1tr2",
        },
        {
          vi: "Quét hoá đơn ngay trên máy, tự điền số tiền và ngày",
          en: "On-device receipt scanning that fills in the amount and date",
        },
        {
          vi: "Widget màn hình chính và màn hình khoá",
          en: "Home Screen and Lock Screen widgets",
        },
        {
          vi: "Báo cáo, ngân sách theo danh mục, nhiều ví và mục tiêu tiết kiệm",
          en: "Reports, category budgets, multiple wallets and saving goals",
        },
        {
          vi: "Sổ chung gia đình, tự chia đều khoản chi chung",
          en: "Shared family book that splits shared expenses evenly",
        },
        {
          vi: "Local-first với SQLite, đồng bộ nhiều thiết bị qua API Golang và PostgreSQL",
          en: "Local-first with SQLite, plus multi-device sync through a Go and PostgreSQL API",
        },
      ],
    },
  },
  {
    slug: "toolnest",
    title: "ToolNest",
    summary: {
      vi: "Bộ công cụ online miễn phí cho PDF, Base64, code, văn bản và thời gian.",
      en: "Free online tools for PDF, Base64, code, text and time.",
    },
    description: {
      vi: "Website hơn 30 công cụ online miễn phí theo phong cách terminal, không cần đăng ký và đa số chạy ngay trên trình duyệt. " +
          "Hỗ trợ tiếng Việt, tiếng Anh và tiếng Trung, có trang quản trị công cụ, tự vận hành trên VPS bằng Docker.",
      en: "A terminal-styled site with 30+ free online tools. No sign-up, and most tools run right in the browser. " +
          "Available in Vietnamese, English and Chinese, with an admin panel for managing tools, and self-hosted on a VPS with Docker.",
    },
    tags: ["Next.js", "TypeScript", "Golang", "MySQL", "Docker", "Tailwind v4"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "shipped",
    liveUrl: "https://toolnest.io.vn",
    featured: true,
    caseStudy: {
      slug: "toolnest",
      metaTitle: {
        vi: "ToolNest: bộ công cụ online miễn phí",
        en: "ToolNest: Free Online Tools",
      },
      metaDescription: {
        vi: "Website hơn 30 công cụ online miễn phí cho PDF, Base64, code, văn bản và thời gian, hỗ trợ ba ngôn ngữ. Xây bằng Next.js, Golang, MySQL và Docker.",
        en: "A site with 30+ free online tools for PDF, Base64, code, text and time, in three languages. Built with Next.js, Golang, MySQL and Docker.",
      },
      features: [
        {
          vi: "Hơn 30 công cụ cho PDF, Base64, code, văn bản và thời gian",
          en: "30+ tools for PDF, Base64, code, text and time",
        },
        {
          vi: "Không cần đăng ký, đa số công cụ xử lý ngay trên trình duyệt",
          en: "No sign-up, and most tools run right in the browser",
        },
        {
          vi: "Giao diện ba ngôn ngữ: tiếng Việt, tiếng Anh và tiếng Trung",
          en: "Interface in three languages: Vietnamese, English and Chinese",
        },
        {
          vi: "Trang quản trị để quản lý công cụ",
          en: "Admin panel for managing tools",
        },
        {
          vi: "Triển khai trên VPS với Docker Compose, Caddy và Cloudflare",
          en: "Deployed on a VPS with Docker Compose, Caddy and Cloudflare",
        },
      ],
    },
  },
  {
    slug: "my_wedding",
    title: "My Wedding",
    summary: {
      vi: "Thiệp mời cưới online.",
      en: "Online wedding invitations.",
    },
    description: {
      vi: "Bắt nguồn từ chính đám cưới của bản thân đã tạo ra web https://wedding-hp-ma.vercel.app để mời cưới, " +
          "tôi đang thực hiện một app cho người khác có thể tự tạo thiệp mời cưới online cho họ.",
      en: "Inspired by my own wedding, which led to the creation of the website https://wedding-hp-ma.vercel.app, I am now developing an app that allows others to create their own online wedding invitations.",
    },
    tags: ["Vue.js", "Next.js", "MySQL", "Golang"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2024",
    status: "in-progress",
    liveUrl: "https://wixio-fe.vercel.app",
    githubUrl: "https://github.com/huyphuong1994",
    featured: true,
    caseStudy: {
      slug: "my-wedding",
      metaTitle: {
        vi: "My Wedding: ứng dụng thiệp mời cưới online",
        en: "My Wedding: Online Wedding Invitation App",
      },
      metaDescription: {
        vi: "Từ website đám cưới của chính mình đến ứng dụng giúp mọi người tự tạo thiệp mời cưới online. Xây bằng Vue.js, Next.js, Golang và MySQL.",
        en: "From my own wedding website to an app that lets anyone create online wedding invitations. Built with Vue.js, Next.js, Golang and MySQL.",
      },
      features: [
        {
          vi: "Bắt nguồn từ website mời cưới cho đám cưới của chính tôi",
          en: "Started as the invitation website for my own wedding",
        },
        {
          vi: "Đang phát triển thành ứng dụng để mọi người tự tạo thiệp mời cưới online",
          en: "Growing into an app where anyone can create their own online invitations",
        },
      ],
    },
  },
  {
    slug: "grid_bot",
    title: "Grid Bot Trading",
    summary: {
      vi: "Một bot giao dịch tự động dạng lưới.",
      en: "An automated grid trading bot.",
    },
    description: {
      vi: "Ứng dụng desktop Bot tự động giao dịch dạng lưới khi thị trường đi ngang ít biến động, có tích hợp AI phân tích thị trường.",
      en: "The Bot desktop application automatically trades in a grid pattern when the market is sideways with low volatility, and it integrates AI for market analysis.",
    },
    tags: ["Python", "Electron.js", "sqlite", "OpenAI"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "shipped",
    githubUrl: "",
    featured: true,
    caseStudy: {
      slug: "grid-bot-trading",
      metaTitle: {
        vi: "Grid Bot Trading: bot giao dịch dạng lưới",
        en: "Grid Bot Trading: Automated Grid Trading Bot",
      },
      metaDescription: {
        vi: "Ứng dụng desktop giao dịch tự động dạng lưới khi thị trường đi ngang, có tích hợp AI phân tích thị trường. Xây bằng Python, Electron.js, SQLite và OpenAI.",
        en: "A desktop app that runs grid trading in sideways markets, with AI market analysis built in. Made with Python, Electron.js, SQLite and OpenAI.",
      },
      features: [
        {
          vi: "Ứng dụng desktop giao dịch tự động dạng lưới",
          en: "Desktop app for automated grid trading",
        },
        {
          vi: "Hoạt động khi thị trường đi ngang, ít biến động",
          en: "Designed for sideways markets with low volatility",
        },
        {
          vi: "Tích hợp AI phân tích thị trường",
          en: "Built-in AI market analysis",
        },
      ],
    },
  },
  {
    slug: "all",
    title: "Other",
    summary: {
      vi: "Quá trình làm việc đã làm rất nhiều dự án của công ty và freelancer.",
      en: "During my career, I've worked on numerous projects for both the company and as a freelancer.",
    },
    description: {
      vi: "Sau hơn 8 năm làm nghề, đã làm rất nhiều dự án lớn nhỏ khác như: dự án quản lý đại lý phân phối xe cho khách hàng nhật," +
          "dự án quản lý đơn hàng tập trung của VCcorp, dự án cho thuê xe oto... Và nhiều dự án khác.",
      en: "After more than 8 years in the profession, I have worked on many large and small projects such as: a project managing car dealerships for Japanese customers, a centralized order management project for VCorp, a car rental project... and many other projects.",
    },
    tags: ["Laravel", "Golang", "Vuejs", "Nuxt.js", "Kafka", "Kubernetes", "PostgreSQL"],
    role: { vi: "Full-stack Developer", en: "Full-stack Developer" },
    year: "2018-2026",
    status: "shipped",
    githubUrl: "https://github.com/huyphuong1994",
    featured: true,
  },
  {
    slug: "ai-translation",
    title: "AI Sub Video",
    summary: {
      vi: "Một AI agent tự động thêm phụ đề và lồng tiếng cho video chuẩn netflix.",
      en: "An AI agent automatically adds subtitles and voiceovers to Netflix-standard videos.",
    },
    description: {
      vi: "Một AI agent tự động thêm phụ đề và lồng tiếng cho video chuẩn netflix.",
      en: "An AI agent automatically adds subtitles and voiceovers to Netflix-standard videos.",
    },
    tags: ["Python", "AI", "Docker"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "in-progress",
    githubUrl: "https://github.com/huyphuong1994",
    featured: false,
  },
  {
    slug: "devtools-cli",
    title: "DevTools CLI",
    summary: {
      vi: "Công cụ dòng lệnh nội bộ tự động hoá workflow hằng ngày.",
      en: "Internal CLI tooling to automate daily engineering workflows.",
    },
    description: {
      vi: "CLI viết bằng Go với plugin system. Tạo scaffold dự án, chạy migration, deploy và review PR tự động với AI.",
      en: "Go CLI with a plugin system. Scaffolds projects, runs migrations, deploys, and performs AI-assisted PR reviews.",
    },
    tags: ["Golang", "Cobra", "OpenAI", "Docker"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2025",
    status: "in-progress",
    githubUrl: "https://github.com/huyphuong1994",
    featured: false,
  },
  {
    slug: "portfolio",
    title: "Terminal Portfolio",
    summary: {
      vi: "Portfolio cá nhân lấy cảm hứng từ giao diện terminal.",
      en: "Personal portfolio site with a terminal-inspired UI.",
    },
    description: {
      vi: "Next.js 16, Tailwind v4, Framer Motion. Song ngữ, SEO tốt, tốc độ tối đa.",
      en: "Next.js 16, Tailwind v4, Framer Motion. Bilingual, SEO-tuned, blazing fast.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind v4", "Framer Motion"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "in-progress",
    githubUrl: "https://github.com/huyphuong1994",
    featured: false,
  },
];

/** Các dự án có trang chi tiết riêng. */
export const caseStudies = projects.filter(
  (project): project is Project & { caseStudy: ProjectCaseStudy } =>
    Boolean(project.caseStudy)
);

/** Nhãn trạng thái dự án, dùng chung cho thẻ dự án và trang chi tiết. */
export const projectStatusLabels: Record<Project["status"], Bilingual> = {
  shipped: { vi: "Đã release", en: "Shipped" },
  "in-progress": { vi: "Đang làm", en: "In progress" },
  archived: { vi: "Lưu trữ", en: "Archived" },
};

/* ============================================================
   Experience — shown as git log entries
   ============================================================ */

export const experiences: Experience[] = [
  {
    hash: "a1b2c3d",
    company: "Công ty cổ phần giải pháp công nghệ Caro",
    role: {
      vi: "Senior Full-stack Developer",
      en: "Senior Full-stack Developer",
    },
    period: "2022 — Present",
    highlights: [
      {
        vi: "Key member xây dựng nền tảng quản lý sân golf của VNPAY phục vụ các hệ thông sân golf lớn.",
        en: "Key members built VNPAY's golf course management platform to serve large golf course systems.",
      },
      {
        vi: "Thiết kế kiến trúc microservices Golang + Kafka, giảm 40% thời gian xử lý.",
        en: "Designed a Go + Kafka microservices architecture, cutting processing time by 40%.",
      },
      {
        vi: "Tích hợp AI vào quy trình code review, tiết kiệm ~8 giờ/người/tuần.",
        en: "Integrated AI into the code review workflow, saving ~8h/dev/week.",
      },
    ],
    stack: ["Golang", "React.js", "MySql", "Kafka", "Kubernetes"],
  },
  {
    hash: "e4f5g6h",
    company: "Công ty cổ phần VCCorp",
    role: { vi: "Full-stack Developer", en: "Full-stack Developer" },
    period: "2020 — 2022",
    highlights: [
      {
        vi: "Xây dựng và bảo trì nền tảng e-commerce B2B với 1M+ SKU.",
        en: "Built and maintained a B2B e-commerce platform with 1M+ SKUs.",
      },
      {
        vi: "Migrate hệ thống legacy PHP sang Laravel + Vue.js, giảm 60% thời gian phát triển tính năng mới.",
        en: "Migrated the legacy PHP stack to Laravel + Vue.js, reducing feature lead time by 60%.",
      },
      {
        vi: "Triển khai CI/CD pipeline và monitoring, giảm thời gian triển khai từ 2 giờ xuống 10 phút.",
        en: "Shipped a CI/CD pipeline and monitoring stack, slashing deploy time from 2h to 10min.",
      },
    ],
    stack: ["PHP", "Laravel", "Vue.js", "MySQL", "Redis", "Docker"],
  },
  {
    hash: "i7j8k9l",
    company: "Công ty TNHH công nghệ PADITECH Việt Nam",
    role: { vi: "Junior Web Developer", en: "Junior Web Developer" },
    period: "2018 — 2020",
    highlights: [
      {
        vi: "Phát triển 10+ website cho khách hàng với Vue.js và Laravel.",
        en: "Delivered 10+ customer websites using Vue.js and Laravel.",
      },
      {
        vi: "Tham gia tối ưu SEO và hiệu năng, nâng điểm PageSpeed trung bình từ 45 lên 92.",
        en: "Led SEO and performance work, raising average PageSpeed score from 45 to 92.",
      },
    ],
    stack: ["PHP", "Laravel", "Vue.js", "jQuery", "MySQL"],
  },
];

/* ============================================================
   Boot-sequence log — decorative lines under hero
   ============================================================ */

export const bootSequence: { label: string; status: "ok" | "info" | "warn" }[] =
  [
    { label: "Loading developer profile", status: "ok" },
    { label: "Establishing secure connection", status: "ok" },
    { label: "Mounting /skills and /projects", status: "ok" },
    { label: "AI copilot initialized", status: "info" },
    { label: "Ready to ship", status: "ok" },
  ];
