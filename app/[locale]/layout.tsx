import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/motion/AuroraBackground";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { LeadCapture } from "@/components/LeadCapture";
import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "nav" });
  const site = getSiteUrl();
  const organization = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": `${site}/#organization`,
        name: "Ikeduru Economic Development Forum",
        alternateName: "IEDF",
        url: site,
        logo: `${site}/images/logo-emblem.png`,
        image: `${site}/images/og-iedf.jpg`,
        email: "info@iedf.org.ng",
        foundingDate: "2025-01-04",
        description:
          "A diaspora-home founded, apolitical non-profit working toward a self-sustaining Ikeduru, Imo State, Nigeria.",
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Ikeduru Local Government Area, Imo State, Nigeria",
        },
        address: {
          "@type": "PostalAddress",
          addressRegion: "Imo State",
          addressCountry: "NG",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: site,
        name: "Ikeduru Economic Development Forum",
        inLanguage: ["en", "ig"],
        publisher: { "@id": `${site}/#organization` },
      },
    ],
  };

  return (
    <NextIntlClientProvider>
      <JsonLd data={organization} />
      <div lang={locale}>
        <a href="#main-content" className="skip-link">
          {t("skipToContent")}
        </a>
        <AuroraBackground />
        <ScrollProgress />
        <LeadCapture />
        <Header />
        <main id="main-content" className="relative">
          {children}
        </main>
        <Footer locale={locale} />
      </div>
    </NextIntlClientProvider>
  );
}
