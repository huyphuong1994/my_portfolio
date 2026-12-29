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
      problem: {
        vi: "Một ngày vận hành sân golf có rất nhiều việc chạy song song: nhận đặt giờ chơi, xếp flight ra sân, phân công caddie và xe buggy, bán và áp dụng voucher, thu tiền rồi xuất hoá đơn. Nếu mỗi việc nằm ở một công cụ riêng, quầy lễ tân và bộ phận điều hành (GO) rất dễ lệch thông tin, nhất là vào giờ cao điểm cuối tuần. Với chuỗi có nhiều sân, việc gom số liệu để quản lý còn khó hơn.",
        en: "A single day at a golf course runs many jobs in parallel: taking tee time bookings, sending flights out, assigning caddies and buggies, selling and redeeming vouchers, collecting payment and issuing invoices. When each job lives in a separate tool, the front desk and the operations team (GO) easily fall out of sync, especially during weekend peaks. For a chain with several courses, pulling the numbers together is even harder.",
      },
      solution: [
        {
          vi: "Golf Platform gom các nghiệp vụ đó vào một hệ thống CMS dùng chung cho sân golf, nằm trong nền tảng quản lý sân golf của VNPAY. Tôi tham gia từ năm 2022 với vai trò Full-stack Developer và là một trong các thành viên chính xây dựng nền tảng.",
          en: "Golf Platform brings those jobs into one shared CMS for golf courses, as part of VNPAY's golf course management platform. I joined in 2022 as a full-stack developer and was one of the key members building the platform.",
        },
        {
          vi: "Lễ tân, bộ phận điều hành và quản lý sân làm việc trên cùng một dữ liệu: lịch đặt chỗ, trạng thái flight, caddie, buggy, voucher và thanh toán. Hoá đơn được xuất ngay trong hệ thống thay vì làm tay ở một phần mềm khác.",
          en: "The front desk, operations and course management all work from the same data: bookings, flight status, caddies, buggies, vouchers and payments. Invoices are issued inside the system instead of by hand in separate software.",
        },
        {
          vi: "Hệ thống đang được nhiều sân golf lớn sử dụng, trong đó có sân Chí Linh, sân Sam Tuyền Lâm, hệ thống sân golf của Vinpearl và nhiều sân khác.",
          en: "The system is in use at many large golf courses, including Chi Linh, Sam Tuyen Lam, the Vinpearl golf courses and others.",
        },
      ],
      stack: [
        {
          name: "React.js",
          role: {
            vi: "Giao diện quản trị cho lễ tân, điều hành và quản lý sân",
            en: "Admin interface for the front desk, operations and course managers",
          },
        },
        {
          name: "Golang",
          role: {
            vi: "Backend API xử lý booking, điều hành flight, voucher và thanh toán",
            en: "Backend API for bookings, flight operations, vouchers and payments",
          },
        },
        {
          name: "MySQL",
          role: {
            vi: "Lưu dữ liệu nghiệp vụ của các sân",
            en: "Stores each course's operational data",
          },
        },
        {
          name: "Redis",
          role: {
            vi: "Cache cho dữ liệu cần đọc nhanh",
            en: "Cache for data that needs fast reads",
          },
        },
        {
          name: "Docker",
          role: {
            vi: "Đóng gói và triển khai các dịch vụ",
            en: "Packages and deploys the services",
          },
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
      problem: {
        vi: "Ghi chép chi tiêu chỉ có ích khi làm đều đặn mỗi ngày, nhưng nhiều ứng dụng bắt tạo tài khoản, liên kết ngân hàng hoặc trả phí hằng tháng, và nhập một khoản phải qua nhiều bước. Người Việt lại quen ghi tiền kiểu “45k”, “1tr2”, “2 triệu”, cách viết mà các ứng dụng nước ngoài không hiểu. Gia đình muốn chung một sổ cũng thường phải chuyển sang bảng tính.",
        en: "Tracking spending only helps if you do it every day, yet many apps demand an account, a bank link or a monthly fee, and logging one entry takes several steps. Vietnamese users also write amounts like “45k”, “1tr2” or “2 triệu”, which foreign apps do not understand. Families who want one shared book often end up in a spreadsheet.",
      },
      solution: [
        {
          vi: "Sổ Thu Chi đi theo hướng local-first: dữ liệu lưu bằng SQLite ngay trên iPhone, dùng được không cần tài khoản hay mạng, không liên kết ngân hàng và không đọc tin nhắn. Ứng dụng khoá được bằng Face ID, Touch ID hoặc mật mã.",
          en: "Sổ Thu Chi is local-first: data is stored with SQLite on the iPhone, it works without an account or a connection, and it never links a bank or reads your messages. The app can be locked with Face ID, Touch ID or a passcode.",
        },
        {
          vi: "Ô nhập nhanh nhận nhiều khoản trong một câu như “cà phê 45k, taxi 1tr2”, tách thành từng khoản và tự đoán danh mục. Khi ngại gõ, người dùng chụp hoá đơn, ứng dụng đọc tổng tiền và ngày ngay trên máy rồi điền sẵn để kiểm tra lại.",
          en: "The quick-entry box accepts several items in one sentence, such as “cà phê 45k, taxi 1tr2”, splits them into separate entries and guesses the category. When typing feels like too much, users photograph a receipt and the app reads the total and date on the device, then fills them in for review.",
        },
        {
          vi: "Ngoài nhập liệu còn có lịch thu chi theo ngày, báo cáo tháng và năm, ngân sách theo danh mục có cảnh báo, nhiều ví, mục tiêu tiết kiệm, khoản định kỳ và widget màn hình chính, màn hình khoá.",
          en: "Beyond entry, the app has a daily calendar, monthly and yearly reports, category budgets with alerts, multiple wallets, saving goals, recurring entries, and Home Screen and Lock Screen widgets.",
        },
        {
          vi: "Bản Pro mua một lần, không thuê bao: bỏ quảng cáo, đồng bộ nhiều iPhone mà không phụ thuộc iCloud, sổ chung gia đình tối đa 5 thành viên và xuất Excel, PDF. Phần đồng bộ chạy qua API Golang và PostgreSQL do tôi tự xây, đăng nhập bằng Apple hoặc email. Ứng dụng lên App Store từ tháng 10/2026.",
          en: "Pro is a one-time purchase with no subscription: no ads, sync across iPhones without relying on iCloud, shared family books for up to 5 members, and Excel and PDF export. Sync runs through a Go and PostgreSQL API I built myself, with Apple or email sign-in. The app has been on the App Store since October 2026.",
        },
      ],
      stack: [
        {
          name: "Swift / SwiftUI",
          role: {
            vi: "Giao diện và logic của ứng dụng iOS",
            en: "The iOS app's interface and logic",
          },
        },
        {
          name: "WidgetKit",
          role: {
            vi: "Widget lịch tháng, tổng tháng và thêm nhanh trên màn hình chính, màn hình khoá",
            en: "Month calendar, month total and quick-add widgets on the Home Screen and Lock Screen",
          },
        },
        {
          name: "SQLite",
          role: {
            vi: "Lưu dữ liệu ngay trên máy, dùng được khi không có mạng",
            en: "On-device storage that works offline",
          },
        },
        {
          name: "Golang",
          role: {
            vi: "API đồng bộ nhiều thiết bị và sổ chung cho bản Pro",
            en: "API for multi-device sync and shared books in Pro",
          },
        },
        {
          name: "PostgreSQL",
          role: {
            vi: "Lưu dữ liệu đồng bộ phía máy chủ",
            en: "Server-side storage for synced data",
          },
        },
      ],
      faq: [
        {
          question: {
            vi: "Sổ Thu Chi có miễn phí không?",
            en: "Is Sổ Thu Chi free?",
          },
          answer: {
            vi: "Có. Bản miễn phí đã có nhập liệu, quét hoá đơn, lịch, báo cáo và ngân sách, kèm một banner quảng cáo nhỏ. Bản Pro mua một lần để bỏ quảng cáo, đồng bộ nhiều thiết bị, dùng sổ chung và xuất Excel, PDF.",
            en: "Yes. The free version includes entry, receipt scanning, the calendar, reports and budgets, with one small banner ad. Pro is a one-time purchase that removes ads and adds multi-device sync, shared books and Excel and PDF export.",
          },
        },
        {
          question: {
            vi: "Dữ liệu thu chi có bị gửi lên máy chủ không?",
            en: "Is my data sent to a server?",
          },
          answer: {
            vi: "Không, trừ khi bạn bật đồng bộ ở bản Pro. Dữ liệu nằm trên iPhone; khi bật đồng bộ, dữ liệu đi qua kết nối mã hoá.",
            en: "No, unless you turn on sync in Pro. Data stays on your iPhone, and when sync is on it travels over an encrypted connection.",
          },
        },
        {
          question: {
            vi: "Ứng dụng chạy trên thiết bị nào?",
            en: "Which devices does it run on?",
          },
          answer: {
            vi: "Hiện Sổ Thu Chi có trên iPhone qua App Store, yêu cầu iOS 18 trở lên, giao diện tiếng Việt và tiếng Anh.",
            en: "Sổ Thu Chi is currently available for iPhone on the App Store, requires iOS 18 or later, and comes in Vietnamese and English.",
          },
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
      problem: {
        vi: "Những việc nhỏ như ghép file PDF, định dạng JSON hay đổi Base64 sang ảnh thường đưa người dùng tới các trang đầy quảng cáo, bắt đăng ký hoặc phải tải tệp lên một máy chủ không rõ ràng. Với tài liệu cá nhân hay dữ liệu công việc, tải lên như vậy rất khó yên tâm. Mỗi việc lại nằm ở một trang khác nhau nên mất thời gian tìm.",
        en: "Small jobs like merging PDFs, formatting JSON or turning Base64 into an image usually send people to ad-heavy sites that want a sign-up or an upload to an unknown server. That is hard to trust with personal documents or work data, and every job lives on a different site.",
      },
      solution: [
        {
          vi: "ToolNest gom hơn 30 công cụ vào một chỗ, chia thành 8 nhóm: công cụ AI, hình ảnh, PDF, video và âm thanh, code và dữ liệu, Base64, văn bản và thời gian. Phần lớn công cụ xử lý ngay trong trình duyệt nên tệp không rời khỏi máy người dùng, không cần tài khoản và không giới hạn số lần dùng.",
          en: "ToolNest puts 30+ tools in one place across 8 groups: AI tools, images, PDF, video and audio, code and data, Base64, text and time. Most tools run in the browser, so files never leave the user's device, with no account and no usage limits.",
        },
        {
          vi: "Một số công cụ tiêu biểu: ghép, tách, nén PDF và chuyển PDF sang JPG; JSON Formatter, JWT Decoder, Hash Generator; chuyển Base64 sang ảnh, CSV, JSON; nén ảnh và xoá nền ảnh bằng AI; nén video; đếm từ, tạo slug URL; Unix Timestamp và Cron Parser.",
          en: "Typical tools include merging, splitting and compressing PDFs and converting PDF to JPG; JSON Formatter, JWT Decoder and Hash Generator; Base64 to image, CSV and JSON; image compression and AI background removal; video compression; word counting and URL slugs; Unix Timestamp and Cron Parser.",
        },
        {
          vi: "Giao diện theo phong cách terminal, có ô tìm công cụ nhanh, chạy tốt trên điện thoại và chuyển được giữa tiếng Việt, tiếng Anh và tiếng Trung. Toàn bộ hệ thống tự vận hành trên VPS bằng Docker Compose, Caddy và Cloudflare.",
          en: "The interface is terminal-styled, with a quick tool search, works well on phones and switches between Vietnamese, English and Chinese. The whole system is self-hosted on a VPS with Docker Compose, Caddy and Cloudflare.",
        },
      ],
      stack: [
        {
          name: "Next.js + TypeScript",
          role: {
            vi: "Giao diện và trang riêng cho từng công cụ ở ba ngôn ngữ",
            en: "The interface and a page for every tool in three languages",
          },
        },
        {
          name: "Tailwind v4",
          role: {
            vi: "Giao diện phong cách terminal, hiển thị tốt trên điện thoại",
            en: "Terminal-style UI that works well on phones",
          },
        },
        {
          name: "Golang",
          role: {
            vi: "API phía máy chủ và trang quản trị công cụ",
            en: "Server-side API and the tool admin panel",
          },
        },
        {
          name: "MySQL",
          role: {
            vi: "Lưu dữ liệu và cấu hình công cụ",
            en: "Stores tool data and configuration",
          },
        },
        {
          name: "Docker",
          role: {
            vi: "Triển khai trên VPS cùng Caddy và Cloudflare",
            en: "Deployment on a VPS alongside Caddy and Cloudflare",
          },
        },
      ],
      faq: [
        {
          question: {
            vi: "ToolNest có mất phí không?",
            en: "Does ToolNest cost anything?",
          },
          answer: {
            vi: "Không. Mọi công cụ đều miễn phí, không giới hạn và không cần tạo tài khoản.",
            en: "No. Every tool is free, unlimited and needs no account.",
          },
        },
        {
          question: {
            vi: "Tệp của tôi có bị tải lên máy chủ không?",
            en: "Are my files uploaded to a server?",
          },
          answer: {
            vi: "Phần lớn công cụ chạy hoàn toàn trong trình duyệt nên tệp không rời khỏi thiết bị của bạn.",
            en: "Most tools run entirely in your browser, so your files never leave your device.",
          },
        },
      ],
    },
  },
  {
    slug: "wedifly",
    title: "Wedifly",
    summary: {
      vi: "Nền tảng tạo thiệp cưới online, mỗi cặp đôi một website riêng.",
      en: "A platform for online wedding invitations, one website per couple.",
    },
    description: {
      vi: "Nền tảng để các cặp đôi tự tạo website mời cưới: chọn một trong 30 mẫu, điền thông tin, thanh toán bằng QR rồi gửi cho từng khách một đường link ghi đúng tên. " +
          "Bắt nguồn từ website mời cưới tôi tự làm cho đám cưới của mình.",
      en: "A platform where couples build their own wedding website: pick one of 30 designs, fill in the details, pay by QR and send every guest a link with their name on it. " +
          "It grew out of the invitation website I built for my own wedding.",
    },
    tags: ["Nuxt", "Vue.js", "TypeScript", "Golang", "MySQL", "Docker"],
    role: { vi: "Solo Developer", en: "Solo Developer" },
    year: "2026",
    status: "shipped",
    liveUrl: "https://wedifly.com",
    featured: true,
    caseStudy: {
      slug: "wedifly",
      metaTitle: {
        vi: "Wedifly: nền tảng tạo thiệp cưới online",
        en: "Wedifly: Online Wedding Invitation Platform",
      },
      metaDescription: {
        vi: "Nền tảng tạo website mời cưới với 30 mẫu, link riêng cho từng khách, xác nhận tham dự và ngày âm lịch. Xây bằng Nuxt, Golang, MySQL và Docker.",
        en: "A wedding website platform with 30 designs, a personal link for every guest, RSVP and lunar dates. Built with Nuxt, Golang, MySQL and Docker.",
      },
      features: [
        {
          vi: "30 mẫu thiệp, có mẫu tương tác như cào vé, ghép hình và trò chơi 8-bit",
          en: "30 designs, including interactive ones such as a scratch card, a jigsaw and an 8-bit game",
        },
        {
          vi: "Mỗi khách một đường link riêng ghi đúng tên, xác nhận tham dự và gửi lời chúc ngay trên thiệp",
          en: "A personal link for every guest, with RSVP and wishes right on the invitation",
        },
        {
          vi: "Tự đổi ngày cưới sang âm lịch, khách đọc thiệp bằng sáu ngôn ngữ",
          en: "Automatic lunar dates, and guests can read the invitation in six languages",
        },
        {
          vi: "Địa chỉ riêng cho từng cặp đôi, gắn được tên miền riêng với HTTPS tự động",
          en: "An address for every couple, with custom domains and automatic HTTPS",
        },
        {
          vi: "Thanh toán bằng QR chuyển khoản, tiền tới là thiệp tự xuất bản",
          en: "Bank transfer by QR, and the site publishes itself once the payment arrives",
        },
      ],
      problem: {
        vi: "Khi chuẩn bị đám cưới của mình, tôi muốn có một website mời cưới kể câu chuyện của hai đứa, ghi rõ lịch các sự kiện, có album ảnh và chỗ để khách xác nhận tham dự, thay vì chỉ gửi thiệp giấy. Tự viết code thì tôi làm được, nhưng phần lớn các cặp đôi không làm được việc đó.",
        en: "While preparing for my own wedding, I wanted an invitation website that told our story, listed the events, held a photo album and let guests confirm they were coming, rather than only sending paper cards. I could code it myself, but most couples cannot.",
      },
      solution: [
        {
          vi: "Bản đầu tiên là website mời cưới cho đám cưới của tôi năm 2023, gồm phần giới thiệu cô dâu chú rể, câu chuyện tình yêu, sự kiện, bộ sưu tập ảnh và mục xác nhận tham dự.",
          en: "The first version was the invitation website for my own wedding in 2023, with sections for the couple, our love story, the events, a photo gallery and RSVP.",
        },
        {
          vi: "Từ đó tôi phát triển Wedifly để các cặp đôi tự làm: chọn mẫu, điền thông tin và xem thiệp đổi theo, xuất bản ở địa chỉ riêng rồi gửi link cho từng khách. Số khách tham dự được cộng sẵn và tải về mở bằng Excel.",
          en: "From there I built Wedifly so couples can do it themselves: pick a design, fill in the details while the invitation updates, publish it at their own address and send each guest a link. Guest numbers are added up automatically and the list opens in Excel.",
        },
        {
          vi: "Hệ thống tự vận hành trên VPS bằng Docker Compose, Caddy và Cloudflare. Giao dịch chuyển khoản được nhận qua webhook của SePay và đối soát định kỳ để không sót đơn.",
          en: "The system is self-hosted on a VPS with Docker Compose, Caddy and Cloudflare. Bank transfers arrive through SePay webhooks and are reconciled on a schedule so no order is missed.",
        },
      ],
      stack: [
        {
          name: "Nuxt + TypeScript",
          role: {
            vi: "Trang nền tảng, bộ dựng thiệp và 30 mẫu, render phía máy chủ để tốt cho SEO",
            en: "The platform, the invitation builder and 30 designs, server-rendered for SEO",
          },
        },
        {
          name: "Golang",
          role: {
            vi: "API cho tài khoản, thiệp, khách mời và thanh toán",
            en: "API for accounts, invitations, guests and payments",
          },
        },
        {
          name: "MySQL + MinIO",
          role: {
            vi: "Lưu dữ liệu thiệp, ảnh và nhạc khách tải lên",
            en: "Stores invitation data and uploaded photos and music",
          },
        },
        {
          name: "Docker",
          role: {
            vi: "Triển khai trên VPS cùng Caddy và Cloudflare",
            en: "Deployment on a VPS alongside Caddy and Cloudflare",
          },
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
      problem: {
        vi: "Khi giá crypto đi ngang trong một vùng hẹp, giao dịch tay vừa tốn thời gian ngồi canh vừa dễ bỏ lỡ các nhịp lên xuống nhỏ. Chiến lược lưới (grid trading) xử lý việc này bằng cách đặt sẵn nhiều lệnh mua bán ở các mức giá cách đều nhau, nhưng cần một công cụ chạy liên tục và cần đánh giá được thị trường có còn đi ngang hay không.",
        en: "When crypto prices move sideways in a narrow range, trading by hand means watching the screen for hours and still missing the small swings. Grid trading handles this by placing buy and sell orders at evenly spaced price levels, but it needs a tool that runs continuously and a way to judge whether the market is still ranging.",
      },
      solution: [
        {
          vi: "Grid Bot Trading là ứng dụng desktop tự đặt và quản lý lưới lệnh trong vùng giá người dùng chọn: mua ở các mức thấp, bán ở các mức cao hơn và lặp lại khi giá dao động trong vùng.",
          en: "Grid Bot Trading is a desktop app that places and manages a grid of orders inside the price range the user chooses: buying at the lower levels, selling at the higher ones and repeating as the price moves within the range.",
        },
        {
          vi: "Chiến lược lưới hợp với thị trường đi ngang, ít biến động, nên bot tích hợp OpenAI để phân tích thị trường, giúp người dùng có thêm góc nhìn trước khi chạy lưới.",
          en: "Grid trading suits sideways, low-volatility markets, so the bot uses OpenAI for market analysis to give the user another view before running a grid.",
        },
        {
          vi: "Phần lõi viết bằng Python, giao diện desktop bằng Electron.js và dữ liệu lưu cục bộ bằng SQLite ngay trên máy người dùng.",
          en: "The core is written in Python, the desktop interface uses Electron.js, and data is stored locally with SQLite on the user's machine.",
        },
      ],
      stack: [
        {
          name: "Python",
          role: {
            vi: "Lõi bot: tính lưới và quản lý lệnh",
            en: "The bot core: grid calculation and order management",
          },
        },
        {
          name: "Electron.js",
          role: {
            vi: "Giao diện ứng dụng desktop",
            en: "The desktop app interface",
          },
        },
        {
          name: "SQLite",
          role: {
            vi: "Lưu dữ liệu cục bộ trên máy người dùng",
            en: "Local storage on the user's machine",
          },
        },
        {
          name: "OpenAI",
          role: {
            vi: "Phân tích thị trường bằng AI",
            en: "AI market analysis",
          },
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
