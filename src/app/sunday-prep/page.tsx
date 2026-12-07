import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCurrentSundayPrep,
  getAllSundayPrepsSorted,
  getAdjacentSundayPrep,
} from "@/lib/sunday-prep-service";
import { SundayPrepViewer } from "@/components/SundayPrepViewer";

export const metadata: Metadata = {
  title: "主日預備・全週綜覽與赴會前收心",
  description:
    "在走進地方教會主日崇拜前，用 12–15 分鐘將週一至週六的經文拼回一張完整地圖，以詩篇禱告收斂心神、預備渴慕的心敬拜神。",
  openGraph: {
    title: "主日預備・全週綜覽與赴會前收心 | 靈修推基古 (QT with Tychicus)",
    description:
      "在走進地方教會主日崇拜前，用 12–15 分鐘將週一至週六的經文拼回一張完整地圖，以詩篇禱告收斂心神、預備渴慕的心敬拜神。",
    siteName: "靈修推基古 (QT with Tychicus)",
  },
};

export default function SundayPrepPage() {
  const prep = getCurrentSundayPrep();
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
