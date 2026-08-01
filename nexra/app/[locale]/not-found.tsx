"use client";

import { Compass } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/components/i18n/LocaleProvider";

export default function NotFound() {
  const { dict } = useLocale();
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-lg text-center">
        <div className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <Compass className="size-6" aria-hidden="true" />
        </div>
        <h1 className="font-display mt-6 text-[2rem] font-extrabold text-secondary sm:text-[2.5rem]">
          {dict.notFound.title}
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-text-muted">
          {dict.notFound.description}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">{dict.notFound.backHome}</Button>
          <Button href="/contact" variant="secondary" icon={false}>
            {dict.notFound.contactUs}
          </Button>
        </div>
      </Container>
    </section>
  );
}
