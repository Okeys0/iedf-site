import type { Metadata } from "next";

const locales = ["en", "ig"] as const;

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL to the one host you want indexed. */
export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://iedf.org.ng").replace(/\/$/, "");
}

type PageSeo = {
  locale: string;
  /** Path after the locale, starting with / or empty for the home page. */
  path?: string;
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
};

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image = "/images/og-iedf.jpg",
  noIndex = false,
  type = "website",
  publishedTime,
}: PageSeo): Metadata {
  const site = getSiteUrl();
  const suffix = path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonical = `${site}/${locale}${suffix}`;
  const languages: Record<string, string> = {
    "x-default": `${site}/en${suffix}`,
  };
  for (const code of locales) {
    languages[code] = `${site}/${code}${suffix}`;
  }

  return {
    title: suffix === "" ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: "Ikeduru Economic Development Forum",
      locale: locale === "ig" ? "ig_NG" : "en_NG",
      alternateLocale: locale === "ig" ? ["en_NG"] : ["ig_NG"],
      images: [{ url: image, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}
