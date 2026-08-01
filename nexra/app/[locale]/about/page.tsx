import type { Metadata } from "next";
import { Target, Compass } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Framework } from "@/components/home/Framework";
import { CTA } from "@/components/home/CTA";
import { AboutValuesGrid } from "@/components/about/AboutValuesGrid";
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
    title: dict.about.title,
    description: dict.about.description,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.nav.about }]} />
      <PageHero
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        description={dict.about.description}
      />

      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <Container className="grid gap-6 sm:grid-cols-2">
          <Reveal className="rounded-2xl border border-border bg-white p-8">
            <Target className="size-7 text-primary" aria-hidden="true" />
            <p className="eyebrow mt-4">{dict.about.missionEyebrow}</p>
            <p className="font-display mt-2 text-[1.25rem] font-bold leading-snug text-secondary">
              {dict.about.missionText}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border border-border bg-white p-8">
            <Compass className="size-7 text-primary" aria-hidden="true" />
            <p className="eyebrow mt-4">{dict.about.visionEyebrow}</p>
            <p className="font-display mt-2 text-[1.25rem] font-bold leading-snug text-secondary">
              {dict.about.visionText}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{dict.about.valuesEyebrow}</p>
            <h2 className="font-display mt-4 text-[2rem] font-bold text-secondary sm:text-[2.5rem]">
              {dict.about.valuesTitle}
            </h2>
          </Reveal>
          <AboutValuesGrid />
        </Container>
      </section>

      <div id="approach">
        <Framework />
      </div>

      <CTA />
    </>
  );
}
