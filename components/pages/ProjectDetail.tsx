import { ExternalLink } from "lucide-react";
import {
  ContactPanel,
  DocColumns,
  DocHeader,
  DocList,
  DocPage,
  DocSection,
  LinkList,
  TagList,
} from "@/components/pages/DocBlocks";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { caseStudies, projectStatusLabels } from "@/lib/data";
import { projectPath, servicePath } from "@/lib/routes";
import { projectJsonLd } from "@/lib/seo";
import { services } from "@/lib/services";
import type { Bilingual, Locale } from "@/types";

const COPY = {
  overview: { vi: "Tổng quan", en: "Overview" },
  features: { vi: "Điểm chính", en: "Key points" },
  services: { vi: "Dịch vụ liên quan", en: "Related services" },
  role: { vi: "Vai trò", en: "Role" },
  year: { vi: "Năm", en: "Year" },
  status: { vi: "Trạng thái", en: "Status" },
  live: { vi: "Xem trực tiếp", en: "View live site" },
} satisfies Record<string, Bilingual>;

export function ProjectDetail({
  project,
  locale,
}: {
  project: (typeof caseStudies)[number];
  locale: Locale;
}) {
  const { slug, metaDescription, features } = project.caseStudy;
  const relatedServices = services.filter((service) =>
    service.projectSlugs.includes(slug)
  );

  const facts = [
    { label: COPY.role[locale], value: project.role[locale] },
    { label: COPY.year[locale], value: project.year },
    {
      label: COPY.status[locale],
      value: projectStatusLabels[project.status][locale],
    },
  ];

  return (
    <DocPage
      locale={locale}
      title={project.title}
      jsonLd={projectJsonLd({
        locale,
        name: project.title,
        description: metaDescription[locale],
        path: projectPath(slug, locale),
        keywords: project.tags,
        dateCreated: project.year,
        liveUrl: project.liveUrl,
      })}
    >
      <DocHeader
        path={locale === "vi" ? "~/portfolio/du-an" : "~/portfolio/projects"}
        command={`cat ${slug}/README.md`}
        title={project.title}
        lead={project.summary[locale]}
      />

      <DocColumns
        main={
          <>
            <DocSection title={COPY.overview[locale]}>
              <p className="text-sm leading-relaxed text-[var(--color-fg-muted)] sm:text-base">
                {project.description[locale]}
              </p>
            </DocSection>

            <DocSection title={COPY.features[locale]}>
              <DocList
                marker="+"
                items={features.map((item) => item[locale])}
              />
            </DocSection>

            <DocSection title={COPY.services[locale]}>
              <LinkList
                links={relatedServices.map((service) => ({
                  href: servicePath(service, locale),
                  label: service.name[locale],
                  note: service.summary[locale],
                }))}
              />
            </DocSection>
          </>
        }
        aside={
          <>
            <TerminalWindow title="project.json">
              <dl className="mb-5 space-y-2 text-sm">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-4">
                    <dt className="text-[var(--color-fg-muted)]">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-[var(--color-fg)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <TagList tags={project.tags} />
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm text-[var(--color-term-green)] underline-offset-4 hover:underline"
                >
                  <ExternalLink size={14} />
                  {project.liveLabel?.[locale] ?? COPY.live[locale]}
                </a>
              )}
            </TerminalWindow>

            <ContactPanel locale={locale} />
          </>
        }
      />
    </DocPage>
  );
}
