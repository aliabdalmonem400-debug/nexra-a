import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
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
    title: dict.blog.eyebrow,
    description: dict.blog.description,
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.blog.eyebrow }]} />
      <PageHero
        eyebrow={dict.blog.eyebrow}
        title={dict.blog.title}
        description={dict.blog.description}
      />

      <section className="pb-24 sm:pb-28">
        <Container className="max-w-2xl">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap justify-center gap-2.5">
              {dict.blog.categories.map((c) => (
                <span key={c} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-medium text-text-muted">
                  {c}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 rounded-3xl border border-border bg-surface px-8 py-16 text-center sm:px-16">
              <div className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <Newspaper className="size-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-6 text-[1.5rem] font-bold text-secondary sm:text-[1.75rem]">
                {dict.blog.comingSoonTitle}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-text-muted">
                {dict.blog.comingSoonDescription}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTA />
    </>
  );
}
