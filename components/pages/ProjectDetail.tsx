import { ExternalLink } from "lucide-react";
import {
  ContactPanel,
  DocColumns,
  DocDefinitions,
  DocFaq,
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
  problem: { vi: "Bài toán", en: "The problem" },
  solution: { vi: "Giải pháp", en: "The solution" },
  features: { vi: "Điểm chính", en: "Key points" },
  stack: { vi: "Công nghệ sử dụng", en: "Tech stack" },
  faq: { vi: "Câu hỏi thường gặp", en: "Frequently asked questions" },
  services: { vi: "Dịch vụ liên quan", en: "Related services" },
  others: { vi: "Dự án khác", en: "Other projects" },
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
  const { slug, metaDescription, features, problem, solution, stack, faq } =
    project.caseStudy;
  const relatedServices = services.filter((service) =>
    service.projectSlugs.includes(slug)
  );
  // Link chéo giữa các trang dự án để trang nào cũng có đường vào từ trang khác.
  const otherProjects = caseStudies.filter(
    (item) => item.caseStudy.slug !== slug
  );
  const paragraphClass =
    "text-sm leading-relaxed text-[var(--color-fg-muted)] sm:text-base";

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
              <p className={paragraphClass}>{project.description[locale]}</p>
            </DocSection>

            <DocSection title={COPY.problem[locale]}>
              <p className={paragraphClass}>{problem[locale]}</p>
            </DocSection>

            <DocSection title={COPY.solution[locale]}>
              <div className="space-y-4">
                {solution.map((paragraph) => (
                  <p key={paragraph.en} className={paragraphClass}>
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            </DocSection>

            <DocSection title={COPY.features[locale]}>
              <DocList
                marker="+"
                items={features.map((item) => item[locale])}
              />
            </DocSection>

            <DocSection title={COPY.stack[locale]}>
              <DocDefinitions
                items={stack.map((item) => ({
                  term: item.name,
                  detail: item.role[locale],
                }))}
              />
            </DocSection>

            {faq && faq.length > 0 && (
              <DocSection title={COPY.faq[locale]}>
                <DocFaq
                  items={faq.map((item) => ({
                    question: item.question[locale],
                    answer: item.answer[locale],
                  }))}
                />
              </DocSection>
            )}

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

            <div>
              <h2 className="mb-3 text-sm font-bold text-[var(--color-fg)]">
                {COPY.others[locale]}
              </h2>
              <LinkList
                links={otherProjects.map((item) => ({
                  href: projectPath(item.caseStudy.slug, locale),
                  label: item.title,
                  note: item.summary[locale],
                }))}
              />
            </div>
          </>
        }
      />
    </DocPage>
  );
}
