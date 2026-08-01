import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { CTA } from "@/components/home/CTA";
import { Results } from "@/components/home/Results";
import { ServiceGrid } from "@/components/services/ServiceGrid";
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
    title: dict.servicesPage.title,
    description: dict.servicesPage.description,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.servicesPage.eyebrow }]} />
      <PageHero
        eyebrow={dict.servicesPage.eyebrow}
        title={dict.servicesPage.title}
        description={dict.servicesPage.description}
      />
      <ServiceGrid />
      <Results />
      <CTA />
    </>
  );
}
