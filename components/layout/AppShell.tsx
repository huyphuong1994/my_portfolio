import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { jetbrains } from "@/lib/fonts";
import type { Locale } from "@/types";

/**
 * Khung <html> dùng chung cho hai root layout (vi) và (en).
 * Tách root layout theo ngôn ngữ để thuộc tính lang đúng ngay trong HTML tĩnh.
 */
export function AppShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} className={jetbrains.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        <LanguageProvider locale={locale}>{children}</LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
