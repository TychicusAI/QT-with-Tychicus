import { PrayerPsalmInfo } from "@/types/devotional";

export interface SermonChapter {
  id: string; // e.g. 'ch-1', 'ch-2'
  index: number; // 1-based chapter index
  title: string;
  body: string;
  pureChineseChars: number;
  estimatedSeconds: number;
  startSec: number; // Cumulative start second (overridden by TTS chapters.json when available)
}

export interface SundaySermon {
  weekId: string; // e.g. '2026-12-07'
  title: string;
  scriptureRef: string; // e.g. '哥林多後書 12:1-21'
  goldenVerseRef: string; // e.g. '哥林多後書 12:9-10'
  goldenVerseText?: string;
  goldenVerseBibliaUrl?: string;
  prayerPsalm?: PrayerPsalmInfo;
  estimatedDurationLabel: string; // e.g. '約 30 分鐘'
  estimatedDurationSeconds: number;
  summary: string;
  chapters: SermonChapter[];
  fullTranscript: string;
  totalPureChineseChars: number;
  audioUrl: string; // e.g. '/audio/2026-12-07/sermon.mp3'
  hasAudio: boolean;
  publishedAt: string;
  isCurrent?: boolean;
}
