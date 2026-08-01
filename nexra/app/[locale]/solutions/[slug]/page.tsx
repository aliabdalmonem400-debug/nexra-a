import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutionsMeta, getSolutionMeta } from "@/lib/data/solutions-meta";
import { SolutionDetailContent } from "@/components/solutions/SolutionDetailContent";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isValidLocale } from "@/lib/i18n/config";

export function generateStaticParams() {
  return solutionsMeta.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const copy = dict.solutions[slug];
  if (!copy) return {};
  return {
    title: `${dict.solutionDetail.titlePrefix} ${copy.title}`,
    description: copy.shortDescription,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getSolutionMeta(slug);
  if (!meta) notFound();

  return <SolutionDetailContent slug={slug} />;
}
