import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { CTA } from "@/components/home/CTA";
import { BuiltFor } from "@/components/home/BuiltFor";
import { SolutionGrid } from "@/components/solutions/SolutionGrid";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.solutionsPage.title,
    description: dict.solutionsPage.description,
  };
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.solutionsPage.eyebrow }]} />
      <PageHero
        eyebrow={dict.solutionsPage.eyebrow}
        title={dict.solutionsPage.title}
        description={dict.solutionsPage.description}
      />
      <BuiltFor />
      <SolutionGrid />
      <CTA />
    </>
  );
}
