import type { Metadata, Viewport } from "next";
import { experiences, personal } from "@/lib/data";
import { absoluteUrl, homePath, servicePath } from "@/lib/routes";
import { services } from "@/lib/services";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";
import type { Locale, Service } from "@/types";

const SITE_NAME = "Đào Huy Phương";
// Khai báo tường minh vì app/ không có root layout nên file opengraph-image
// không được Next.js tự gắn vào các trang.
const OG_IMAGE = `${SITE_URL}/opengraph-image`;
const OG_IMAGE_ALT = "Đào Huy Phương — Full-stack Developer & Freelancer";

const PERSON_ID = `${SITE_URL}#person`;
const WEBSITE_ID = `${SITE_URL}#website`;
const serviceId = (key: string) => `${SITE_URL}#service-${key}`;

const HOME_COPY: Record<Locale, { title: string; description: string }> = {
  vi: {
    title: "Đào Huy Phương · Full-stack Developer Freelancer Việt Nam",
    description:
      "Full-stack Developer freelance, 7+ năm kinh nghiệm. Nhận làm website, app di động, phần mềm, tích hợp AI. Next.js, React, Golang, Laravel. Liên hệ báo giá ngay.",
  },
  en: {
    title: "Đào Huy Phương · Freelance Full-stack Developer in Vietnam",
    description:
      "Freelance full-stack developer with 7+ years of experience. Websites, mobile apps, custom software and AI integration with Next.js, React, Golang and Laravel.",
  },
};

const OG_LOCALE: Record<Locale, string> = { vi: "vi_VN", en: "en_US" };

const KEYWORDS = [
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
  "nhận làm app di động",
  "thuê làm app iOS",
  "phát triển app React Native",
  "phát triển app Flutter",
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
  "freelance mobile app developer",
  "freelance iOS developer",
  "freelance React Native developer",
  "freelance Flutter developer",
  "remote full-stack developer",
  // Tech
  "Next.js Developer",
  "React Developer",
  "Vue.js Developer",
  "Golang Developer",
  "Laravel Developer",
  "Python Developer",
  "Swift Developer",
  "React Native Developer",
  "Flutter Developer",
  "TypeScript",
  "Tailwind CSS",
  "Full-stack Developer",
];

/** Cặp URL của cùng một trang ở hai ngôn ngữ. */
export type LocalizedPaths = Record<Locale, string>;

/** Canonical trỏ về chính trang, hreflang khai báo đủ cả hai bản ngôn ngữ. */
function alternatesFor(locale: Locale, paths: LocalizedPaths) {
  return {
    canonical: paths[locale],
    languages: { vi: paths.vi, en: paths.en, "x-default": paths.vi },
  };
}

function socialFor(
  locale: Locale,
  path: string,
  title: string,
  description: string
) {
  return {
    openGraph: {
      type: "website" as const,
      locale: OG_LOCALE[locale],
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      creator: "@Huyphuong94",
      images: [OG_IMAGE],
    },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
};

/** Metadata gốc cho từng root layout, cũng là metadata của trang chủ. */
export function rootMetadata(locale: Locale): Metadata {
  const { title, description } = HOME_COPY[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${SITE_NAME}` },
    description,
    applicationName: SITE_NAME,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    keywords: KEYWORDS,
    authors: [{ name: personal.name, url: SITE_URL }],
    creator: personal.name,
    publisher: personal.name,
    category: "technology",
    alternates: alternatesFor(locale, {
      vi: homePath("vi"),
      en: homePath("en"),
    }),
    ...socialFor(locale, homePath(locale), title, description),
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
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    formatDetection: {
      telephone: true,
      email: true,
      address: false,
    },
  };
}

/** Metadata cho trang con; openGraph phải khai báo lại vì Next.js không gộp sâu. */
export function pageMetadata({
  locale,
  title,
  description,
  paths,
}: {
  locale: Locale;
  title: string;
  description: string;
  paths: LocalizedPaths;
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(locale, paths),
    ...socialFor(locale, paths[locale], title, description),
  };
}

const personReference = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: personal.name,
  url: SITE_URL,
};

/**
 * JSON-LD của trang chủ: ProfilePage bọc Person, kèm các Service và WebSite.
 * Person lồng trực tiếp trong mainEntity theo đúng ví dụ của Google.
 */
export function homeJsonLd(locale: Locale) {
  const { title, description } = HOME_COPY[locale];
  const url = absoluteUrl(homePath(locale));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: title,
        inLanguage: locale,
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          ...personReference,
          alternateName: ["Dao Huy Phuong", "huyphuong"],
          jobTitle: "Full-stack Developer & Freelancer",
          description,
          image: OG_IMAGE,
          email: `mailto:${personal.email}`,
          telephone: personal.phoneE164,
          sameAs: [personal.github, personal.linkedin],
          address: { "@type": "PostalAddress", ...personal.address },
          knowsLanguage: ["vi", "en"],
          knowsAbout: [
            "Web Development",
            "Software Development",
            "Full-stack Development",
            "Mobile App Development",
            "iOS Development",
            "Next.js",
            "React",
            "Vue.js",
            "Golang",
            "Python",
            "PHP",
            "Laravel",
            "TypeScript",
            "Tailwind CSS",
            "Swift",
            "SwiftUI",
            "React Native",
            "Flutter",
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
          makesOffer: services.map(({ key }) => ({
            "@type": "Offer",
            itemOffered: { "@id": serviceId(key) },
          })),
          // Lấy tên từ dữ liệu kinh nghiệm để khớp với chữ hiển thị trên trang.
          worksFor: {
            "@type": "Organization",
            name: experiences[0].company,
            alternateName: "Caro Technology Solutions",
          },
        },
      },
      ...services.map((service) => ({
        "@type": "Service",
        "@id": serviceId(service.key),
        name: service.name[locale],
        serviceType: service.serviceType,
        description: service.metaDescription[locale],
        provider: { "@id": PERSON_ID },
        areaServed: ["VN", "Worldwide"],
        url: absoluteUrl(servicePath(service, locale)),
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        // Theo thứ tự ưu tiên; tên miền viết thường đặt cuối theo khuyến nghị.
        alternateName: ["Dao Huy Phuong", "huyphuong.dev"],
        inLanguage: "vi",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

/** BreadcrumbList cho trang con: Trang chủ → trang hiện tại. */
function breadcrumb(locale: Locale, title: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "vi" ? "Trang chủ" : "Home",
        item: absoluteUrl(homePath(locale)),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: absoluteUrl(path),
      },
    ],
  };
}

export function serviceJsonLd(
  locale: Locale,
  service: Service
) {
  const path = servicePath(service, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId(service.key),
        name: service.name[locale],
        serviceType: service.serviceType,
        description: service.metaDescription[locale],
        provider: personReference,
        areaServed: ["VN", "Worldwide"],
        url: absoluteUrl(path),
      },
      breadcrumb(locale, service.name[locale], path),
    ],
  };
}

export function projectJsonLd({
  locale,
  name,
  description,
  path,
  keywords,
  dateCreated,
  liveUrl,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  keywords: string[];
  dateCreated: string;
  liveUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name,
        description,
        url: absoluteUrl(path),
        inLanguage: locale,
        keywords: keywords.join(", "),
        dateCreated,
        creator: personReference,
        // Nối trang dự án với sản phẩm thật, ví dụ App Store hoặc website đang chạy.
        ...(liveUrl && { sameAs: liveUrl }),
      },
      breadcrumb(locale, name, path),
    ],
  };
}
