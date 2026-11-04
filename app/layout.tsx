import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { personal } from "@/lib/data";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

/**
 * JetBrains Mono — our single typeface.
 * Portfolio is a terminal, so everything sings in monospace.
 */
const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_NAME = "Đào Huy Phương";
const SITE_TITLE =
  "Đào Huy Phương · Full-stack Developer Freelancer Việt Nam";
const SITE_DESCRIPTION =
  "Full-stack Developer freelance, 7+ năm kinh nghiệm. Nhận làm website, phần mềm, tích hợp AI. Next.js, React, Golang, Laravel. Liên hệ báo giá ngay.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · Đào Huy Phương — Freelance Developer",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    // Brand
    "Đào Huy Phương",
    "Dao Huy Phuong",
    "huyphuong portfolio",
    // Freelancer intent (vi)
    "freelancer Việt Nam",
    "lập trình viên freelance",
    "thuê lập trình viên",
    "thuê developer",
    "thuê full-stack developer",
    "freelancer fullstack",
    "nhận làm website",
    "nhận làm phần mềm",
    "thiết kế website theo yêu cầu",
    "phát triển phần mềm theo yêu cầu",
    "outsource developer Vietnam",
    "thuê coder freelance",
    "thuê người làm web",
    "viết app theo yêu cầu",
    "làm web bán hàng",
    "làm website công ty",
    "làm website doanh nghiệp",
    "xây dựng hệ thống quản trị",
    "tích hợp AI vào website",
    // Freelancer intent (en)
    "freelance full-stack developer",
    "hire full-stack developer Vietnam",
    "hire web developer",
    "hire software engineer",
    "freelance Next.js developer",
    "freelance React developer",
    "freelance Golang developer",
    "freelance Laravel developer",
    "remote full-stack developer",
    // Tech
    "Next.js Developer",
    "React Developer",
    "Vue.js Developer",
    "Golang Developer",
    "Laravel Developer",
    "Python Developer",
    "TypeScript",
    "Tailwind CSS",
    "Full-stack Developer",
  ],
  authors: [{ name: personal.name, url: SITE_URL }],
  creator: personal.name,
  publisher: personal.name,
  category: "technology",
  // Chỉ khai báo hreflang khi mỗi ngôn ngữ có URL riêng. Tiếng Anh hiện được
  // đổi phía client trên cùng URL nên crawler chỉ thấy bản tiếng Việt.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@Huyphuong94",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
};

/**
 * Schema.org JSON-LD — ProfilePage bọc Person, kèm các Service và WebSite.
 * Person lồng trực tiếp trong mainEntity theo đúng ví dụ của Google; các node
 * khác trỏ về nó qua @id.
 */
const PERSON_ID = `${SITE_URL}#person`;
const WEBSITE_ID = `${SITE_URL}#website`;

const services = [
  {
    slug: "web",
    name: "Thiết kế & phát triển Website theo yêu cầu",
    serviceType: "Web Development",
    description:
      "Nhận làm website cho doanh nghiệp, startup, cá nhân: landing page, web bán hàng, CMS, hệ thống quản trị nội bộ. Tối ưu SEO, tốc độ và bảo mật.",
  },
  {
    slug: "software",
    name: "Phát triển Phần mềm & SaaS theo yêu cầu",
    serviceType: "Software Development",
    description:
      "Xây dựng phần mềm SaaS, ứng dụng nội bộ, microservices, REST/GraphQL API. Migration legacy, tối ưu performance.",
  },
  {
    slug: "ai",
    name: "Tích hợp AI & Automation",
    serviceType: "AI Integration",
    description:
      "Tích hợp OpenAI/Claude vào sản phẩm: chatbot, AI agent, automation workflow, content generation, intelligent search.",
  },
];

const serviceId = (slug: string) => `${SITE_URL}#service-${slug}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: SITE_TITLE,
      inLanguage: "vi-VN",
      dateModified: SITE_LAST_MODIFIED,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: personal.name,
        alternateName: ["Dao Huy Phuong", "huyphuong"],
        jobTitle: "Full-stack Developer & Freelancer",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: `mailto:${personal.email}`,
        telephone: personal.phoneE164,
        sameAs: [personal.github],
        address: { "@type": "PostalAddress", ...personal.address },
        knowsLanguage: ["vi", "en"],
        knowsAbout: [
          "Web Development",
          "Software Development",
          "Full-stack Development",
          "Next.js",
          "React",
          "Vue.js",
          "Golang",
          "Python",
          "PHP",
          "Laravel",
          "TypeScript",
          "Tailwind CSS",
          "PostgreSQL",
          "MySQL",
          "Redis",
          "Docker",
          "Kubernetes",
          "Microservices",
          "REST API",
          "GraphQL",
          "OpenAI",
          "AI Integration",
          "Prompt Engineering",
        ],
        // makesOffer yêu cầu kiểu Offer, nên bọc từng Service trong một Offer.
        makesOffer: services.map(({ slug }) => ({
          "@type": "Offer",
          itemOffered: { "@id": serviceId(slug) },
        })),
        worksFor: {
          "@type": "Organization",
          name: "Caro Technology Solutions",
        },
      },
    },
    ...services.map(({ slug, name, serviceType, description }) => ({
      "@type": "Service",
      "@id": serviceId(slug),
      name,
      serviceType,
      description,
      provider: { "@id": PERSON_ID },
      areaServed: ["VN", "Worldwide"],
      url: `${SITE_URL}#contact`,
    })),
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      // Theo thứ tự ưu tiên; tên miền viết thường đặt cuối theo khuyến nghị.
      alternateName: ["Dao Huy Phuong", "huyphuong.dev"],
      description: SITE_DESCRIPTION,
      inLanguage: "vi-VN",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* JSON-LD for Google Rich Results & AI assistants */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
