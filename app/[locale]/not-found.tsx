import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";

export default async function LocaleNotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "seo" });

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-6 py-28">
      <p className="font-data text-[10px] uppercase tracking-[0.25em] text-gold-bright">404</p>
      <h1 className="mt-4 text-5xl">{t("notFoundTitle")}</h1>
      <p className="mt-4 text-ink-muted">{t("notFoundText")}</p>
      <div className="mt-8">
        <Button href={`/${locale}`}>{t("notFoundHome")}</Button>
      </div>
    </section>
  );
}
