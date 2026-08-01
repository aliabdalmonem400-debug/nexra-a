import type { Metadata } from "next";
import { Mail, CalendarClock, ShieldCheck, Clock, Lock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQ } from "@/components/home/FAQ";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, WHATSAPP_NUMBER_DISPLAY, WHATSAPP_HREF, LINKEDIN_URL } from "@/lib/contact";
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
    title: dict.contact.eyebrow,
    description: dict.contact.description,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const trustIcons = [Clock, Lock, ShieldCheck];

  return (
    <>
      <Breadcrumbs items={[{ label: dict.contact.eyebrow }]} />
      <PageHero
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        description={dict.contact.description}
      />

      <section className="pb-24 sm:pb-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-4">
            <a
              href={CONTACT_EMAIL_HREF}
              aria-label={dict.header.emailAriaLabel}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-secondary/20"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-secondary">{dict.contact.emailLabel}</span>
                <span dir="ltr" className="block text-sm text-text-muted">{CONTACT_EMAIL}</span>
              </span>
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.header.whatsappAriaLabel}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-secondary/20"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <WhatsAppIcon className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-secondary">{dict.contact.whatsappLabel}</span>
                <span dir="ltr" className="block text-sm text-text-muted">{WHATSAPP_NUMBER_DISPLAY}</span>
              </span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.header.linkedinAriaLabel}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-secondary/20"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <LinkedInIcon className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-secondary">{dict.contact.linkedinLabel}</span>
                <span className="block text-sm text-text-muted">{dict.contact.linkedinDescription}</span>
              </span>
            </a>

            <div className="rounded-2xl border border-border bg-secondary p-5">
              <span className="flex items-center gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                  <CalendarClock className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{dict.contact.calendlyTitle}</span>
                  <span className="block text-sm text-white/60">{dict.contact.calendlyDescription}</span>
                </span>
              </span>
              <div className="mt-4">
                <Button href="/book-a-strategy-call" size="md" className="w-full justify-center">
                  {dict.common.bookStrategyCall}
                </Button>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
              {dict.contact.trustPoints.map((text, i) => {
                const Icon = trustIcons[i];
                return (
                  <div key={text} className="flex items-center gap-3">
                    <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-[0.8125rem] text-text-muted">{text}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      <FAQ />
    </>
  );
}
