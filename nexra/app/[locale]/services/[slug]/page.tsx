import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesMeta, getServiceMeta } from "@/lib/data/services-meta";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isValidLocale } from "@/lib/i18n/config";

export function generateStaticParams() {
  return servicesMeta.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const copy = dict.services[slug];
  if (!copy) return {};
  return {
    title: copy.title,
    description: copy.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getServiceMeta(slug);
  if (!meta) notFound();

  return <ServiceDetailContent slug={slug} />;
}
