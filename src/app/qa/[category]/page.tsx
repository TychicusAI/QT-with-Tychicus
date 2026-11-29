import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { QAListViewer } from "@/components/QAListViewer";
import {
  getAllQAArticles,
  getQACategories,
  getQAArticleBySlug,
} from "@/lib/qa-service";

export function generateStaticParams() {
  return getQACategories().map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const matchedCategory = getQACategories().find((c) => c.id === category);
  if (!matchedCategory) {
    return {
      title: "阿咕信箱｜靈修推基古",
    };
  }

  return {
    title: `${matchedCategory.name}｜阿咕信箱`,
    description: matchedCategory.description,
    openGraph: {
      title: `${matchedCategory.name}｜阿咕信箱`,
      description: matchedCategory.description,
      siteName: "靈修推基古 (QT with Tychicus)",
    },
  };
}

export default async function QACategoryOrLegacySlugPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categories = getQACategories();
  const matchedCategory = categories.find((c) => c.id === category);

  if (matchedCategory) {
    const articles = getAllQAArticles();
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-stone-900 dark:text-stone-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <QAListViewer
            categories={categories}
            articles={articles}
            initialCategory={matchedCategory.id}
          />
        </main>
      </div>
    );
  }

  const legacyArticle = getQAArticleBySlug(category);
  if (legacyArticle && legacyArticle.status === "published") {
    permanentRedirect(`/qa/${legacyArticle.category}/${legacyArticle.slug}`);
  }

  notFound();
}
