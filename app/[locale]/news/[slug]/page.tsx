import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { AccentLine } from "@/lib/accent";
import { Reveal } from "@/components/motion/Reveal";
import { getNewsPost, newsPosts } from "@/lib/content/news";
import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl, pageMetadata } from "@/lib/seo";
import { FilmBand } from "@/components/FilmBand";
import { films, type FilmKey } from "@/lib/content/films";

export function generateStaticParams() {
  return newsPosts.flatMap((post) =>
    ["en", "ig"].map((locale) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return { title: "News" };
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMetadata({
    locale,
    path: `/news/${post.slug}`,
    title: t(`${post.messageKey}Title`),
    description: t(`${post.messageKey}Summary`),
    type: "article",
    publishedTime: post.date,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "news" });
  const tFilms = await getTranslations({ locale, namespace: "films" });
  const appealFilms: FilmKey[] = ["appeal", "projects"];
  const bodyKeys = [1, 2, 3, 4, 5, 6].map((n) => `${post.messageKey}P${n}`);

  const categoryLabel =
    post.category === "event"
      ? t("catEvent")
      : post.category === "press"
        ? t("catPress")
        : t("catAnnouncement");

  const site = getSiteUrl();
  const article = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: t(`${post.messageKey}Title`),
    datePublished: post.date,
    description: t(`${post.messageKey}Summary`),
    inLanguage: locale,
    mainEntityOfPage: `${site}/${locale}/news/${post.slug}`,
    author: {
      "@type": "NGO",
      name: "Ikeduru Economic Development Forum",
      url: site,
    },
    publisher: {
      "@type": "NGO",
      name: "Ikeduru Economic Development Forum",
      logo: {
        "@type": "ImageObject",
        url: `${site}/images/logo-emblem.png`,
      },
    },
    image: `${site}/images/og-iedf.jpg`,
  };

  return (
    <>
      <JsonLd data={article} />
      <PageHero
        eyebrow={categoryLabel}
        title={
          <AccentLine
            text={t(`${post.messageKey}Title`)}
            accent={t(`${post.messageKey}Accent`)}
          />
        }
        subline={new Date(post.date).toLocaleDateString(
          locale === "ig" ? "en-GB" : locale,
          { year: "numeric", month: "long", day: "numeric" }
        )}
      />

      <article className="mx-auto max-w-3xl px-6 pb-20">
        <Reveal className="space-y-6 text-[15.5px] leading-[1.85] text-ink-muted">
          {bodyKeys.map((key) => {
            if (!t.has(key)) return null;
            return <p key={key}>{t(key)}</p>;
          })}
        </Reveal>

        {post.slug === "ikeduru-skills-acquisition-centre" && (
          <div className="-mx-6 sm:mx-0">
            <FilmBand
              eyebrow={tFilms("eyebrow")}
              title={tFilms("isacTitle")}
              accent={tFilms("isacAccent")}
              playLabel={tFilms("play")}
              films={appealFilms.map((key) => ({
                id: films[key].id,
                title: tFilms(`${key}Title`),
                caption: tFilms(`${key}Text`),
              }))}
            />
          </div>
        )}

        {post.relatedHref && post.relatedLabelKey && t.has(post.relatedLabelKey) && (
          <Reveal className="mt-10">
            <Button href={`/${locale}${post.relatedHref}`}>{t(post.relatedLabelKey)}</Button>
          </Reveal>
        )}

        <Reveal className="mt-12">
          <Link
            href={`/${locale}/news`}
            className="inline-flex items-center gap-2 text-sm text-gold-bright hover:text-gold-pale"
          >
            <ArrowLeft size={15} />
            {t("backToNews")}
          </Link>
        </Reveal>
      </article>
    </>
  );
}
