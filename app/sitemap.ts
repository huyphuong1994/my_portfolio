import type { MetadataRoute } from "next";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

// Bỏ changeFrequency/priority vì Google bỏ qua hai trường này.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: SITE_LAST_MODIFIED }];
}
