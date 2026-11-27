/**
 * Shared TypeScript interfaces for the portfolio.
 * Keeps data shapes explicit so TS catches mismatches at build time.
 */

/** Supported UI languages for bilingual content. */
export type Locale = "vi" | "en";

/** Bilingual string — each piece of content provides both locales. */
export interface Bilingual {
  vi: string;
  en: string;
}

/** Single navigation entry (rendered as a CLI flag). */
export interface NavItem {
  /** Anchor target on the page, e.g. "#projects". */
  href: string;
  /** Bilingual display label in CLI flag form, e.g. "--dự-án" / "--projects". */
  flag: Bilingual;
  /** Bilingual human-readable label. */
  label: Bilingual;
}

/** Skill category (grouping within the tech stack). */
export type SkillCategory =
  | "backend"
  | "frontend"
  | "mobile"
  | "database"
  | "devops"
  | "ai";

/** A single tool/framework/language in the stack. */
export interface Skill {
  name: string;
  category: SkillCategory;
  /** 0-100 proficiency; used for the progress bar visual. */
  level: number;
  /** Years of hands-on experience. */
  years: number;
}

/** Một công nghệ trong dự án kèm vai trò của nó. */
export interface StackRole {
  name: string;
  role: Bilingual;
}

/** Nội dung riêng của trang chi tiết dự án. */
export interface ProjectCaseStudy {
  /** Slug trên URL, dùng dấu gạch ngang. */
  slug: string;
  metaTitle: Bilingual;
  metaDescription: Bilingual;
  features: Bilingual[];
  /** Bài toán dự án giải quyết, một đoạn văn. */
  problem: Bilingual;
  /** Cách giải quyết, mỗi phần tử là một đoạn văn. */
  solution: Bilingual[];
  /** Vai trò của từng công nghệ chính trong dự án. */
  stack: StackRole[];
  /** Câu hỏi riêng của dự án; bỏ trống thì trang không hiện mục FAQ. */
  faq?: FaqItem[];
}

/** A project displayed in the projects grid. */
export interface Project {
  slug: string;
  title: string;
  summary: Bilingual;
  description: Bilingual;
  tags: string[];
  /** Which role the dev played, e.g. "Lead", "Solo", "Team". */
  role: Bilingual;
  year: string;
  status: "shipped" | "in-progress" | "archived";
  liveUrl?: string;
  /** Nhãn riêng cho nút liveUrl, ví dụ khi link trỏ tới App Store thay vì website. */
  liveLabel?: Bilingual;
  githubUrl?: string;
  featured: boolean;
  /** Có giá trị thì dự án được tạo trang chi tiết riêng. */
  caseStudy?: ProjectCaseStudy;
}

/** Một cặp câu hỏi và trả lời trên trang dịch vụ. */
export interface FaqItem {
  question: Bilingual;
  answer: Bilingual;
}

/** Một dịch vụ, mỗi dịch vụ có một trang riêng ở cả hai ngôn ngữ. */
export interface Service {
  /** Định danh ngắn, dùng cho @id trong JSON-LD. */
  key: string;
  slug: Bilingual;
  /** Giá trị schema.org serviceType. */
  serviceType: string;
  name: Bilingual;
  /** Mô tả một dòng cho danh sách dịch vụ ở trang chủ. */
  summary: Bilingual;
  metaTitle: Bilingual;
  metaDescription: Bilingual;
  intro: Bilingual;
  scope: Bilingual[];
  audience: Bilingual[];
  /** Thành tích thực tế, lấy từ dữ liệu kinh nghiệm hoặc dự án đã phát hành. */
  proof: Bilingual[];
  /** Slug trong caseStudy của các dự án liên quan. */
  projectSlugs: string[];
  stack: string[];
  /** Câu hỏi riêng của dịch vụ, hiển thị trước các câu hỏi chung. */
  faq: FaqItem[];
}

/** A work/education entry in the experience timeline. */
export interface Experience {
  /** Short commit-style hash for the git-log aesthetic. */
  hash: string;
  company: string;
  role: Bilingual;
  period: string;
  /** Bulleted highlights — kept concise for terminal readability. */
  highlights: Bilingual[];
  stack: string[];
}

/** Individual stat displayed as a `const` declaration in the hero. */
export interface HeroStat {
  label: string;
  value: string;
  /** Syntax color for the value token. */
  tone: "green" | "amber" | "blue" | "purple" | "cyan";
}

/** Payload posted to /api/contact. */
export interface ContactPayload {
  name: string;
  phone: string;
  email?: string;
  message: string;
}
