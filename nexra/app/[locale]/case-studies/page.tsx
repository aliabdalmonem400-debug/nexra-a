import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CTA } from "@/components/home/CTA";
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
    title: dict.caseStudies.eyebrow,
    description: dict.caseStudies.cardDescription,
  };
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.caseStudies.eyebrow }]} />
      <PageHero eyebrow={dict.caseStudies.eyebrow} title={dict.caseStudies.title} />

      <section className="pb-24 sm:pb-28">
        <Container className="max-w-2xl">
          <Reveal>
            <div className="rounded-3xl border border-border bg-surface px-8 py-16 text-center sm:px-16">
              <div className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <FileText className="size-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-6 text-[1.5rem] font-bold text-secondary sm:text-[1.75rem]">
                {dict.caseStudies.cardTitle}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-text-muted">
                {dict.caseStudies.cardDescription}
              </p>
              <div className="mt-8 flex justify-center">
                <Button href="/book-a-strategy-call" variant="secondary">
                  {dict.caseStudies.cardCta}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTA />
    </>
  );
}
