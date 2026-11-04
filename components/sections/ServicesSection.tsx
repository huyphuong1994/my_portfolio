"use client";

/**
 * Services section — a directory listing rather than a card grid: each service
 * is one row of `ls -l`, linking to its own page.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { servicePath } from "@/lib/routes";
import { services } from "@/lib/services";

export function ServicesSection() {
  const { t, locale } = useLanguage();

  return (
    <section id="services" className="relative scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          path="~/portfolio/services"
          command="ls -l ./services"
          title={locale === "vi" ? "Dịch vụ" : "Services"}
          description={
            locale === "vi"
              ? "Những việc tôi nhận làm freelance cho doanh nghiệp, startup và cá nhân."
              : "What I take on as a freelancer for businesses, startups and individuals."
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <TerminalWindow title="services/" bodyClassName="p-0 sm:p-0">
            <ul className="divide-y divide-[var(--color-border)]">
              {services.map((service) => (
                <li key={service.key}>
                  <Link
                    href={servicePath(service, locale)}
                    className="group grid gap-x-6 gap-y-2 px-5 py-5 transition-colors hover:bg-[var(--color-bg-hover)] sm:px-6 md:grid-cols-[12rem_1fr_auto] md:items-center"
                  >
                    <span className="truncate text-xs text-[var(--color-term-cyan)]">
                      {service.slug[locale]}/
                    </span>
                    <div>
                      <h3 className="mb-1 text-base font-bold text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-term-green)] sm:text-lg">
                        {t(service.name)}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-fg-muted)]">
                        {t(service.summary)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-fg-muted)] transition-colors group-hover:text-[var(--color-term-green)]">
                      {locale === "vi" ? "xem chi tiết" : "details"}
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  );
}
