"use client";

/**
 * A compact VI ⇄ EN switch, styled as a terminal flag.
 * Sits in the header and in the mobile drawer.
 *
 * Dùng thẻ <a> thật để crawler đi theo được sang bản ngôn ngữ còn lại. Hai ngôn
 * ngữ nằm ở hai root layout khác nhau nên chuyển trang vốn là tải lại toàn trang.
 */

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localizedPath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

const OPTIONS: { locale: Locale; label: string }[] = [
  { locale: "vi", label: "VI" },
  { locale: "en", label: "EN" },
];

export function LanguageToggle({ className }: { className?: string }) {
  const { locale } = useLanguage();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center gap-0 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-0.5 font-mono text-[11px]",
        className
      )}
    >
      {OPTIONS.map((option) => (
        <a
          key={option.locale}
          href={localizedPath(pathname, option.locale)}
          hrefLang={option.locale}
          aria-current={locale === option.locale ? "true" : undefined}
          className={cn(
            "rounded px-2 py-1 transition-colors",
            locale === option.locale
              ? "bg-[var(--color-term-green)]/15 text-[var(--color-term-green)]"
              : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          )}
        >
          {option.label}
        </a>
      ))}
    </div>
  );
}
