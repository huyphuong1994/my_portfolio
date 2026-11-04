import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { jetbrains } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "404 · Đào Huy Phương",
  description: "Không tìm thấy trang này.",
};

/** Trang 404 toàn cục, bắt buộc vì dự án có nhiều root layout. */
export default function GlobalNotFound() {
  return (
    <html lang="vi" className={jetbrains.variable}>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4">
          <p className="mb-3 text-sm text-[var(--color-fg-muted)]">
            <span className="text-[var(--color-term-green)]">$</span> cd
            ./trang-nay
          </p>
          <h1 className="mb-3 text-3xl font-black text-[var(--color-fg)]">
            404: no such file or directory
          </h1>
          <p className="mb-6 text-sm leading-relaxed text-[var(--color-fg-muted)]">
            Không tìm thấy trang này. Page not found.
          </p>
          <Link
            href="/"
            className="text-sm text-[var(--color-term-green)] underline-offset-4 hover:underline"
          >
            cd ~
          </Link>
        </main>
      </body>
    </html>
  );
}
