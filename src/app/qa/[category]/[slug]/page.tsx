import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { QADetailReader } from "@/components/QADetailReader";
import {
  getPublishedQAArticles,
  getQAArticleByCategoryAndSlug,
  getAdjacentQAArticles,
} from "@/lib/qa-service";

export function generateStaticParams() {
  return getPublishedQAArticles().map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getQAArticleByCategoryAndSlug(category, slug);
  if (!article || article.status !== "published") {
    return {
      title: "找不到此封回信 | 阿咕信箱",
    };
  }

  const ogTitle = `${article.title}｜阿咕信箱`;
  const ogDescription = article.summary;
  const ogImage = article.comicImage
    ? {
        url: article.comicImage,
        width: 1344,
        height: 756,
        alt: article.comicAlt || `${article.title} 四格漫畫`,
      }
    : {
        url: "/images/tychicoo/avatar.jpg",
        width: 1024,
        height: 1024,
        alt: "推基咕（Tychi-Coo）阿咕信箱",
      };

  return {
    title: ogTitle,
    description: ogDescription,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `/qa/${article.category}/${article.slug}`,
      siteName: "靈修推基古 (QT with Tychicus)",
      locale: "zh_TW",
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage.url],
    },
  };
}

export default async function QADetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = getQAArticleByCategoryAndSlug(category, slug);

  if (!article || article.status !== "published") {
    notFound();
  }

  const { prev, next } = getAdjacentQAArticles(slug, category);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-stone-900 dark:text-stone-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <QADetailReader article={article} prevArticle={prev} nextArticle={next} />
      </main>
    </div>
  );
}
