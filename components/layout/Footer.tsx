/**
 * Footer — styled as a terminal status bar / tmux footer.
 * Server component: nhận locale qua prop để danh sách dịch vụ và dự án chỉ nằm
 * trong HTML, không bị đóng gói vào JavaScript gửi xuống trình duyệt.
 */

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { caseStudies, personal } from "@/lib/data";
import { projectPath, servicePath } from "@/lib/routes";
import { services } from "@/lib/services";
import type { Bilingual, Locale } from "@/types";

const COPY = {
  services: { vi: "dich-vu/", en: "services/" },
  projects: { vi: "du-an/", en: "projects/" },
  sitemap: { vi: "Liên kết trong trang", en: "Site links" },
  status: { vi: "Sẵn sàng cho cơ hội mới", en: "Open to new opportunities" },
  online: { vi: "Đang online", en: "Online" },
  builtWith: { vi: "Xây bằng", en: "Built with" },
} satisfies Record<string, Bilingual>;

/** Một cột link nội bộ, trình bày như kết quả lệnh `ls`. */
function FooterLinkGroup({
  dir,
  links,
}: {
  dir: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="space-y-2">
      <div className="text-xs text-[var(--color-fg-dim)]">
        ~/portfolio <span className="text-[var(--color-term-green)]">$</span> ls{" "}
        {dir}
      </div>
      <ul className="space-y-1.5">
        {links.map((link) => (
          <li key={link.href}>
            {/* Không prefetch: footer có nhiều link, tải trước hết sẽ phí băng thông. */}
            <Link
              href={link.href}
              prefetch={false}
              className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const buildYear = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-[var(--color-border)] bg-[var(--color-bg-elev)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Left — CLI signature */}
          <div className="space-y-2">
            <div className="text-xs text-[var(--color-fg-dim)]">
              ~/portfolio <span className="text-[var(--color-term-green)]">$</span>{" "}
              whoami
            </div>
            <div className="text-lg font-bold text-[var(--color-fg)]">
              {personal.name}
            </div>
            <div className="text-sm text-[var(--color-fg-muted)]">
              {personal.title[locale]} · {personal.location[locale]}
            </div>
          </div>

          {/* Middle — socials */}
          <div className="space-y-2">
            <div className="text-xs text-[var(--color-fg-dim)]">
              ~/portfolio <span className="text-[var(--color-term-green)]">$</span>{" "}
              cat contacts.txt
            </div>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
            >
              <GithubIcon size={14} /> github.com/{personal.githubHandle}
            </a>
            <br />
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
            >
              <Mail size={14} /> {personal.email}
            </a>
            <br />
            <a
              href={`tel:${personal.phoneE164}`}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-term-green)]"
            >
              <Phone size={14} /> {personal.phone}
            </a>
          </div>

          {/* Right — status line */}
          <div className="space-y-2 md:text-right">
            <div className="text-xs text-[var(--color-fg-dim)]">
              ~/portfolio <span className="text-[var(--color-term-green)]">$</span>{" "}
              uptime
            </div>
            <div className="text-sm text-[var(--color-fg-muted)]">
              {COPY.status[locale]}
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-term-green)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-term-green)]" />
              </span>
              <span className="text-xs text-[var(--color-term-green)]">
                {COPY.online[locale]}
              </span>
            </div>
          </div>
        </div>

        {/* Link nội bộ tới mọi trang dịch vụ và dự án, giúp Google tìm và
            đánh giá các trang con từ bất kỳ trang nào. */}
        <nav
          aria-label={COPY.sitemap[locale]}
          className="mt-10 grid gap-10 border-t border-[var(--color-border)] pt-8 sm:grid-cols-2"
        >
          <FooterLinkGroup
            dir={COPY.services[locale]}
            links={services.map((service) => ({
              href: servicePath(service, locale),
              label: service.name[locale],
            }))}
          />
          <FooterLinkGroup
            dir={COPY.projects[locale]}
            links={caseStudies.map((project) => ({
              href: projectPath(project.caseStudy.slug, locale),
              label: project.title,
            }))}
          />
        </nav>

        {/* Bottom status bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--color-border)] pt-4 text-[11px] text-[var(--color-fg-dim)] sm:flex-row sm:items-center">
          <div>
            © {buildYear} {personal.name}. {COPY.builtWith[locale]}{" "}
            <span className="text-[var(--color-term-green)]">Next.js</span>,{" "}
            <span className="text-[var(--color-term-cyan)]">Tailwind</span> &{" "}
            <span className="text-[var(--color-term-purple)]">Framer Motion</span>.
          </div>
          <div className="font-mono">
            <span className="text-[var(--color-fg-faint)]">build:</span>{" "}
            <span className="text-[var(--color-fg-muted)]">stable</span>
            <span className="mx-2 text-[var(--color-fg-faint)]">·</span>
            <span className="text-[var(--color-fg-faint)]">branch:</span>{" "}
            <span className="text-[var(--color-term-green)]">main</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
