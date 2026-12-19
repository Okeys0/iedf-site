import type { MetadataRoute } from "next";
import { newsPosts } from "@/lib/content/news";
import { activeProjects } from "@/lib/content/projects";
import { getSiteUrl } from "@/lib/seo";

const locales = ["en", "ig"] as const;

const staticPaths = [
  "",
  "/about",
  "/about/leadership",
  "/about-ikeduru",
  "/projects",
  "/join-us",
  "/inauguration",
  "/donate",
  "/contact",
  "/news",
  "/privacy",
];

function languages(path: string) {
  const site = getSiteUrl();
  return {
    en: `${site}/en${path}`,
    ig: `${site}/ig${path}`,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const paths = [
    ...staticPaths,
    ...activeProjects.map((project) => `/projects/${project.slug}`),
    ...newsPosts.map((post) => `/news/${post.slug}`),
  ];
  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    const news = newsPosts.find((post) => path === `/news/${post.slug}`);
    for (const locale of locales) {
      entries.push({
        url: `${site}/${locale}${path}`,
        lastModified: news ? new Date(news.date) : new Date(),
        changeFrequency: path === "" ? "weekly" : news ? "yearly" : "monthly",
        priority: path === "" ? 1 : path.startsWith("/projects/") || path.startsWith("/news/") ? 0.6 : 0.8,
        alternates: { languages: languages(path) },
      });
    }
  }

  return entries;
}
