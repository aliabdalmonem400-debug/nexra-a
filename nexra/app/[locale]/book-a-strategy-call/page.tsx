import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { QualificationForm } from "@/components/booking/QualificationForm";
import { BenefitsGrid } from "@/components/booking/BenefitsGrid";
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
    title: dict.booking.eyebrow,
    description: dict.booking.description,
  };
}

export default async function BookCallPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.booking.eyebrow }]} />
      <PageHero
        eyebrow={dict.booking.eyebrow}
        title={dict.booking.title}
        description={dict.booking.description}
      />

      <BenefitsGrid />

      <section className="pb-24 sm:pb-28">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">{dict.booking.step1Label}</p>
            <h2 className="font-display mt-2 text-[1.25rem] font-bold text-secondary">{dict.booking.step1Title}</h2>
            <p className="mt-2 text-sm text-text-muted">{dict.booking.step1Description}</p>
            <div className="mt-6">
              <QualificationForm />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">{dict.booking.step2Label}</p>
            <h2 className="font-display mt-2 text-[1.25rem] font-bold text-secondary">{dict.booking.step2Title}</h2>
            <p className="mt-2 text-sm text-text-muted">{dict.booking.step2Description}</p>
            <div className="mt-6 flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
              <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <CalendarClock className="size-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-secondary">{dict.booking.calendlyPlaceholderTitle}</p>
              <p className="max-w-xs text-[0.8125rem] text-text-faint">
                {dict.booking.calendlyPlaceholderDescription}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
