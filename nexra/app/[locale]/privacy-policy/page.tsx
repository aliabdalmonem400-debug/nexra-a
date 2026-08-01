import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Section";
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
  return { title: dict.legal.privacy.title };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const { privacy } = dict.legal;

  return (
    <>
      <Breadcrumbs items={[{ label: privacy.title }]} />
      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl">
          <p className="eyebrow">{dict.footer.columnLegal}</p>
          <h1 className="font-display mt-4 text-[2rem] font-extrabold text-secondary sm:text-[2.5rem]">
            {privacy.title}
          </h1>
          <p className="mt-3 text-sm text-text-faint">{privacy.lastUpdated}</p>

          <div className="mt-10 space-y-8 text-[0.9375rem] leading-relaxed text-text-muted">
            {privacy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-[1.125rem] font-bold text-secondary">{section.title}</h2>
                <p className="mt-3">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
