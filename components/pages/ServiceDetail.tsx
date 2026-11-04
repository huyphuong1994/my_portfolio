import {
  ContactPanel,
  DocColumns,
  DocFaq,
  DocHeader,
  DocList,
  DocPage,
  DocSection,
  LinkList,
  TagList,
} from "@/components/pages/DocBlocks";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { caseStudies } from "@/lib/data";
import { projectPath, servicePath } from "@/lib/routes";
import { serviceJsonLd } from "@/lib/seo";
import { commonFaq, services } from "@/lib/services";
import type { Bilingual, Locale, Service } from "@/types";

const COPY = {
  scope: { vi: "Phạm vi công việc", en: "What's included" },
  audience: { vi: "Phù hợp với ai", en: "Who it's for" },
  proof: { vi: "Kinh nghiệm thực tế", en: "Track record" },
  projects: { vi: "Dự án liên quan", en: "Related projects" },
  faq: { vi: "Câu hỏi thường gặp", en: "Frequently asked questions" },
  others: { vi: "Dịch vụ khác", en: "Other services" },
} satisfies Record<string, Bilingual>;

export function ServiceDetail({
  service,
  locale,
}: {
  service: Service;
  locale: Locale;
}) {
  const name = service.name[locale];
  const relatedProjects = caseStudies.filter((project) =>
    service.projectSlugs.includes(project.caseStudy.slug)
  );
  const otherServices = services.filter((item) => item.key !== service.key);

  return (
    <DocPage
      locale={locale}
      title={name}
      jsonLd={serviceJsonLd(locale, service)}
    >
      <DocHeader
        path={locale === "vi" ? "~/portfolio/dich-vu" : "~/portfolio/services"}
        command={`cat ${service.slug[locale]}.md`}
        title={name}
        lead={service.intro[locale]}
      />

      <DocColumns
        main={
          <>
            <DocSection title={COPY.scope[locale]}>
              <DocList
                marker="+"
                items={service.scope.map((item) => item[locale])}
              />
            </DocSection>

            <DocSection title={COPY.audience[locale]}>
              <DocList
                marker=">"
                markerClassName="text-[var(--color-term-cyan)]"
                items={service.audience.map((item) => item[locale])}
              />
            </DocSection>

            <DocSection title={COPY.proof[locale]}>
              <DocList
                marker="[ OK ]"
                items={service.proof.map((item) => item[locale])}
              />
            </DocSection>

            <DocSection title={COPY.projects[locale]}>
              <LinkList
                links={relatedProjects.map((project) => ({
                  href: projectPath(project.caseStudy.slug, locale),
                  label: project.title,
                  note: project.summary[locale],
                }))}
              />
            </DocSection>

            <DocSection title={COPY.faq[locale]}>
              <DocFaq
                items={[...service.faq, ...commonFaq].map((item) => ({
                  question: item.question[locale],
                  answer: item.answer[locale],
                }))}
              />
            </DocSection>
          </>
        }
        aside={
          <>
            <ContactPanel locale={locale} />

            <TerminalWindow title="stack.json">
              <TagList tags={service.stack} />
            </TerminalWindow>

            <div>
              <h2 className="mb-3 text-sm font-bold text-[var(--color-fg)]">
                {COPY.others[locale]}
              </h2>
              <LinkList
                links={otherServices.map((item) => ({
                  href: servicePath(item, locale),
                  label: item.name[locale],
                }))}
              />
            </div>
          </>
        }
      />
    </DocPage>
  );
}
