import type { Metadata } from "next";
import { ProjectDetail } from "@/components/pages/ProjectDetail";
import {
  getProject,
  projectMetadata,
  projectParams,
} from "@/lib/page-loaders";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return projectMetadata(slug, "vi");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProjectDetail project={getProject(slug)} locale="vi" />;
}
