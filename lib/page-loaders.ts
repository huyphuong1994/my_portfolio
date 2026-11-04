import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/data";
import { projectPath, servicePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import type { Locale } from "@/types";

/** Tìm dữ liệu theo slug trên URL; slug lạ trả về 404. */
export function getService(slug: string, locale: Locale) {
  return services.find((item) => item.slug[locale] === slug) ?? notFound();
}

export function getProject(slug: string) {
  return caseStudies.find((item) => item.caseStudy.slug === slug) ?? notFound();
}

export const serviceParams = (locale: Locale) =>
  services.map((service) => ({ slug: service.slug[locale] }));

export const projectParams = () =>
  caseStudies.map((project) => ({ slug: project.caseStudy.slug }));

export function serviceMetadata(slug: string, locale: Locale): Metadata {
  const service = getService(slug, locale);

  return pageMetadata({
    locale,
    title: service.metaTitle[locale],
    description: service.metaDescription[locale],
    paths: {
      vi: servicePath(service, "vi"),
      en: servicePath(service, "en"),
    },
  });
}

export function projectMetadata(slug: string, locale: Locale): Metadata {
  const { caseStudy } = getProject(slug);

  return pageMetadata({
    locale,
    title: caseStudy.metaTitle[locale],
    description: caseStudy.metaDescription[locale],
    paths: {
      vi: projectPath(caseStudy.slug, "vi"),
      en: projectPath(caseStudy.slug, "en"),
    },
  });
}
