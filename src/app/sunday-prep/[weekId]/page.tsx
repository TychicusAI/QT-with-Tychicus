import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getSundayPrepByWeekId,
  getAllSundayPrepsSorted,
  getAdjacentSundayPrep,
  getAllSundayPrepParams,
} from "@/lib/sunday-prep-service";
import { SundayPrepViewer } from "@/components/SundayPrepViewer";

export function generateStaticParams() {
  return getAllSundayPrepParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ weekId: string }>;
}): Promise<Metadata> {
  const { weekId } = await params;
  const prep = getSundayPrepByWeekId(weekId);
  if (!prep) {
    return { title: "找不到主日預備" };
  }
  return {
    title: `主日預備：${prep.title}`,
    description: prep.summary,
    openGraph: {
      title: `主日預備：${prep.title} | 靈修推基古 (QT with Tychicus)`,
      description: prep.summary,
      siteName: "靈修推基古 (QT with Tychicus)",
    },
  };
}

export default async function SundayPrepWeekPage({
  params,
}: {
  params: Promise<{ weekId: string }>;
}) {
  const { weekId } = await params;
  const prep = getSundayPrepByWeekId(weekId);
  if (!prep) {
    notFound();
  }
  const allPreps = getAllSundayPrepsSorted();
  const { prev, next } = getAdjacentSundayPrep(prep.weekId);

  return (
    <SundayPrepViewer
      prep={prep}
      allPreps={allPreps}
      prevPrep={prev}
      nextPrep={next}
    />
  );
}
