import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/data";
import { absoluteUrl, homePath, projectPath, servicePath } from "@/lib/routes";
import { services } from "@/lib/services";
import { SITE_LAST_MODIFIED } from "@/lib/site";
import type { Locale } from "@/types";

const LOCALES: Locale[] = ["vi", "en"];

// Bỏ changeFrequency/priority vì Google bỏ qua hai trường này.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = LOCALES.flatMap((locale) => [
    homePath(locale),
    ...services.map((service) => servicePath(service, locale)),
    ...caseStudies.map((project) =>
      projectPath(project.caseStudy.slug, locale)
    ),
  ]);

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: SITE_LAST_MODIFIED,
  }));
}
