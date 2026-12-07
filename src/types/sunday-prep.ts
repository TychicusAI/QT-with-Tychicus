import { PrayerPsalmInfo } from "@/types/devotional";

export interface SundayPrepMapNode {
  dayId: string; // 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'
  dayLabel: string; // e.g. '週一'
  scripture: string; // e.g. '12:1-6'
  title: string; // e.g. '樂園異象的克制'
  note: string; // Concise 1-line summary
  phase: string; // e.g. '前半章：十架翻轉'
  isPivot?: boolean; // True for the chapter's theological climax/pivot
}

export interface SundayPrepChapter {
  id: string; // e.g. 'ch-1', 'ch-2'
  index: number; // 1-based chapter index
  title: string;
  body: string;
  pureChineseChars: number;
  estimatedReadingMinutes: number;
}

export interface SundayPrep {
  weekId: string; // e.g. '2026-12-07'
  title: string;
  scriptureRef: string; // e.g. '哥林多後書 12:1-21'
  goldenVerseRef: string; // e.g. '哥林多後書 12:9-10'
  goldenVerseText?: string;
  goldenVerseBibliaUrl?: string;
  prayerPsalm?: PrayerPsalmInfo;
  estimatedReadingLabel: string; // e.g. '約 6 分鐘閱讀'
  estimatedReadingMinutes: number;
  summary: string;
  chapterMap?: SundayPrepMapNode[];
  chapters: SundayPrepChapter[];
  fullTranscript: string;
  totalPureChineseChars: number;
  publishedAt: string;
  isCurrent?: boolean;
}
