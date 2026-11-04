import type { Metadata } from "next";
import { ServiceDetail } from "@/components/pages/ServiceDetail";
import {
  getService,
  serviceMetadata,
  serviceParams,
} from "@/lib/page-loaders";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => serviceParams("en");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return serviceMetadata(slug, "en");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ServiceDetail service={getService(slug, "en")} locale="en" />;
}
