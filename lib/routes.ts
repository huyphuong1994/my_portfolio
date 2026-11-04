import { services } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import type { Locale, Service } from "@/types";

export const homePath = (locale: Locale) => (locale === "vi" ? "/" : "/en");

export const servicePath = (service: Service, locale: Locale) =>
  locale === "vi"
    ? `/dich-vu/${service.slug.vi}`
    : `/en/services/${service.slug.en}`;

export const projectPath = (slug: string, locale: Locale) =>
  locale === "vi" ? `/du-an/${slug}` : `/en/projects/${slug}`;

export const absoluteUrl = (path: string) =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;

/** Tìm URL của trang hiện tại ở ngôn ngữ còn lại; mặc định về trang chủ. */
export function localizedPath(pathname: string, target: Locale): string {
  const service = services.find(
    (item) =>
      pathname === servicePath(item, "vi") ||
      pathname === servicePath(item, "en")
  );
  if (service) return servicePath(service, target);

  const project = pathname.match(/^(?:\/du-an|\/en\/projects)\/([^/]+)$/);
  if (project) return projectPath(project[1], target);

  return homePath(target);
}
