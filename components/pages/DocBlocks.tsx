import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { personal } from "@/lib/data";
import { homePath } from "@/lib/routes";
import type { Bilingual, Locale } from "@/types";

/**
 * Khối dựng cho các trang con, trình bày như đang `cat` một file markdown trong
 * terminal. Đều là server component và không có hiệu ứng ẩn nội dung, nên toàn
 * bộ chữ hiện ngay trong HTML.
 */

const COPY = {
  home: { vi: "Trang chủ", en: "Home" },
  contactTitle: { vi: "Trao đổi về dự án", en: "Talk about your project" },
  contactBody: {
    vi: "Phản hồi trong vòng 24h làm việc.",
    en: "I reply within 24 working hours.",
  },
  contactCta: { vi: "gửi yêu cầu", en: "send a request" },
} satisfies Record<string, Bilingual>;

export function DocPage({
  locale,
  title,
  jsonLd,
  children,
}: {
  locale: Locale;
  title: string;
  jsonLd: unknown;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main id="top" className="relative overflow-x-hidden">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-xs text-[var(--color-fg-muted)]"
          >
            <Link
              href={homePath(locale)}
              className="transition-colors hover:text-[var(--color-term-green)]"
            >
              {COPY.home[locale]}
            </Link>
            <span aria-hidden="true" className="text-[var(--color-term-green)]">
              /
            </span>
            <span aria-current="page" className="text-[var(--color-fg)]">
              {title}
            </span>
          </nav>
          {children}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function DocHeader({
  path,
  command,
  title,
  lead,
  children,
}: {
  path: string;
  command: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-12 max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm">
        <span className="text-[var(--color-fg-muted)]">{path}</span>
        <span className="text-[var(--color-term-green)]">$</span>
        <span className="text-[var(--color-fg-muted)]">{command}</span>
      </div>
      <h1 className="mb-5 text-3xl font-black leading-[1.1] tracking-tight text-[var(--color-fg)] sm:text-4xl md:text-5xl">
        <span
          aria-hidden="true"
          className="mr-3 text-[var(--color-term-green)] glow-green"
        >
          &gt;
        </span>
        {title}
      </h1>
      <p className="text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-lg">
        {lead}
      </p>
      {children}
    </header>
  );
}

/** Bố cục hai cột lệch: nội dung chính bên trái, cột phụ dính bên phải. */
export function DocColumns({
  main,
  aside,
}: {
  main: ReactNode;
  aside: ReactNode;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">{main}</div>
      <aside className="space-y-6 lg:sticky lg:top-20 lg:col-span-4 lg:self-start">
        {aside}
      </aside>
    </div>
  );
}

export function DocSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-[var(--color-border)] py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-5 text-lg font-bold text-[var(--color-fg)] sm:text-xl">
        <span aria-hidden="true" className="mr-2 text-[var(--color-term-green)]">
          ##
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Danh sách có ký hiệu đầu dòng kiểu terminal, ví dụ "+" hoặc "[ OK ]". */
export function DocList({
  marker,
  markerClassName = "text-[var(--color-term-green)]",
  items,
}: {
  marker: string;
  markerClassName?: string;
  items: string[];
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-[var(--color-fg-muted)] sm:text-base"
        >
          <span
            aria-hidden="true"
            className={`shrink-0 whitespace-pre font-medium ${markerClassName}`}
          >
            {marker}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Câu hỏi thường gặp; để mở sẵn thay vì accordion để mọi câu trả lời nằm trong HTML. */
export function DocFaq({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="space-y-6">
      {items.map(({ question, answer }) => (
        <div key={question}>
          <h3 className="mb-1.5 text-sm font-medium text-[var(--color-fg)] sm:text-base">
            {question}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-fg-muted)] sm:text-base">
            {answer}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Danh sách "tên: mô tả", ví dụ công nghệ kèm vai trò trong dự án. */
export function DocDefinitions({
  items,
}: {
  items: { term: string; detail: string }[];
}) {
  return (
    <dl className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)]">
      {items.map(({ term, detail }) => (
        <div
          key={term}
          className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4"
        >
          <dt className="text-sm font-medium text-[var(--color-term-green)]">
            {term}
          </dt>
          <dd className="text-sm leading-relaxed text-[var(--color-fg-muted)]">
            {detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded border border-[var(--color-border)] bg-[var(--color-bg-hover)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-fg-muted)]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/** Danh sách link nội bộ, mỗi dòng một trang. */
export function LinkList({
  links,
}: {
  links: { href: string; label: string; note?: string }[];
}) {
  return (
    <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)]">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[var(--color-bg-hover)]"
          >
            <span>
              <span className="block text-sm font-medium text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-term-green)]">
                {link.label}
              </span>
              {link.note && (
                <span className="mt-0.5 block text-xs leading-relaxed text-[var(--color-fg-muted)]">
                  {link.note}
                </span>
              )}
            </span>
            <ArrowRight
              size={14}
              className="shrink-0 text-[var(--color-fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-term-green)]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ContactPanel({ locale }: { locale: Locale }) {
  return (
    <TerminalWindow title="contact.sh" prompt="./contact --now">
      <h2 className="mb-2 text-base font-bold text-[var(--color-fg)]">
        {COPY.contactTitle[locale]}
      </h2>
      <p className="mb-4 text-sm leading-relaxed text-[var(--color-fg-muted)]">
        {COPY.contactBody[locale]}
      </p>
      <Link
        href={`${homePath(locale)}#contact`}
        className="group mb-4 inline-flex items-center gap-2 rounded-md border border-[var(--color-term-green)]/40 bg-[var(--color-term-green)]/10 px-4 py-2.5 text-sm font-medium text-[var(--color-term-green)] transition-all hover:border-[var(--color-term-green)] hover:bg-[var(--color-term-green)]/20"
      >
        <span>$</span>
        {COPY.contactCta[locale]}
        <ArrowRight
          size={14}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>
      <div className="space-y-2 text-sm">
        <a
          href={`mailto:${personal.email}`}
          className="flex items-center gap-2 break-all text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
        >
          <Mail size={14} className="shrink-0" /> {personal.email}
        </a>
        <a
          href={`tel:${personal.phoneE164}`}
          className="flex items-center gap-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
        >
          <Phone size={14} className="shrink-0" /> {personal.phone}
        </a>
      </div>
    </TerminalWindow>
  );
}
