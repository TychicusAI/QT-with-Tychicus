import type { MetadataRoute } from "next";
import { DevotionalVersion, DevotionalWeek } from "@/types/devotional";
import {
  allYouthWeeks,
  allFamilyWeeks,
  allEncoreWeeks,
  allMissionWeeks,
  allSolaceWeeks,
  allExegesisWeeks,
} from "@/lib/devotional-service";
import { getPublishedQAArticles } from "@/lib/qa-service";
import { getAllBookBibliographies } from "@/lib/books-service";
import { getAllSundayPrepsSorted } from "@/lib/sunday-prep-service";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://qt-with-tychicus.vercel.app";

function parseValidDate(value: string | undefined, fallback: Date): Date {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/archive`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/sunday-prep`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/qa`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // 僅收錄各軌道實際擁有專屬內容的週次，避免將 fallback 重複內容送進 sitemap
  const devotionalTracks: [DevotionalVersion, DevotionalWeek[]][] = [
    ["youth", allYouthWeeks],
    ["family", allFamilyWeeks],
    ["encore", allEncoreWeeks],
    ["mission", allMissionWeeks],
    ["solace", allSolaceWeeks],
    ["exegesis", allExegesisWeeks],
  ];

  const devotionalRoutes: MetadataRoute.Sitemap = [];
  for (const [version, weeks] of devotionalTracks) {
    for (const week of weeks) {
      const weekDate = parseValidDate(week.id, now);
      for (const day of week.days) {
        devotionalRoutes.push({
          url: `${SITE_URL}/devotional/${version}/${week.id}/${day.id}`,
          lastModified: weekDate,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  const qaRoutes: MetadataRoute.Sitemap = getPublishedQAArticles().map(
    (article) => ({
      url: `${SITE_URL}/qa/${article.category}/${article.slug}`,
      lastModified: parseValidDate(article.publishedAt, now),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const sundayPrepRoutes: MetadataRoute.Sitemap = getAllSundayPrepsSorted().map(
    (prep) => ({
      url: `${SITE_URL}/sunday-prep/${prep.weekId}`,
      lastModified: parseValidDate(prep.publishedAt, now),
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  // /books 本身為重新導向頁，直接收錄各卷書目實體頁面
  const bookRoutes: MetadataRoute.Sitemap = getAllBookBibliographies().map(
    (book) => ({
      url: `${SITE_URL}/books/${book.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticRoutes, ...sundayPrepRoutes, ...devotionalRoutes, ...qaRoutes, ...bookRoutes];
}
