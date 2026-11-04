"use client";

/**
 * Bilingual (vi/en) context.
 *
 * Ngôn ngữ lấy từ URL thông qua root layout (`/` là tiếng Việt, `/en` là tiếng
 * Anh), nên HTML render sẵn đã đúng ngôn ngữ và crawler đọc được cả hai bản.
 */

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Bilingual, Locale } from "@/types";

interface LanguageContextValue {
  locale: Locale;
  /** Helper to resolve a Bilingual value to the current locale. */
  t: (value: Bilingual) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ locale, t: (text: Bilingual) => text[locale] }),
    [locale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/** Hook — must be called inside a component wrapped by <LanguageProvider>. */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
