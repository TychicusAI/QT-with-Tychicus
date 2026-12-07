"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Calendar,
  BookMarked,
  Users,
  Sun,
  Compass,
  HeartHandshake,
  ScrollText,
  Church,
  Map,
} from "lucide-react";
import { DevotionalWeek } from "@/types/devotional";
import { SundayPrep } from "@/types/sunday-prep";
import { formatWeekDateRange } from "@/lib/devotional-service";
import { useIsDayCompleted, toggleDayCompleted } from "@/lib/storage";
import confetti from "canvas-confetti";

interface TodayHeroCardProps {
  week: DevotionalWeek;
  recommendedDayId: string;
  sundayPrep?: SundayPrep | null;
}

export function TodayHeroCard({ week, recommendedDayId, sundayPrep }: TodayHeroCardProps) {
  const [userSelectedDayId, setUserSelectedDayId] = useState<string | null>(null);
  const effectiveRecommended =
    recommendedDayId === "sun" && !sundayPrep ? "mon" : recommendedDayId;
  const selectedDayId = userSelectedDayId ?? effectiveRecommended;
  const isSundayMode = selectedDayId === "sun" && Boolean(sundayPrep);

  const isFamily = week.version === "family";
  const isEncore = week.version === "encore";
  const isMission = week.version === "mission";
  const isSolace = week.version === "solace";
  const isExegesis = week.version === "exegesis";
  const currentDay = week.days.find((d) => d.id === selectedDayId) || week.days[0];
  const completed = useIsDayCompleted(week.version, week.id, currentDay.id);

  const handleToggleCheck = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = toggleDayCompleted(week.version, week.id, currentDay.id);
    if (nextState) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border p-4 sm:p-8 md:p-10 shadow-xl transition-all ${
        isSundayMode
          ? "bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-100/40 dark:from-amber-950/50 dark:via-slate-900/70 dark:to-slate-950 border-amber-400/50 dark:border-amber-600/50 shadow-amber-500/10"
          : isExegesis
          ? "bg-gradient-to-br from-purple-500/15 via-violet-500/10 to-purple-100/30 dark:from-purple-950/40 dark:via-slate-900/60 dark:to-slate-950 border-purple-300/40 dark:border-purple-700/40 shadow-purple-500/5"
          : isSolace
          ? "bg-gradient-to-br from-sky-500/15 via-cyan-500/10 to-sky-100/30 dark:from-sky-950/40 dark:via-slate-900/60 dark:to-slate-950 border-sky-300/40 dark:border-sky-700/40 shadow-sky-500/5"
          : isMission
          ? "bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-indigo-100/30 dark:from-indigo-950/40 dark:via-slate-900/60 dark:to-slate-950 border-indigo-300/40 dark:border-indigo-700/40 shadow-indigo-500/5"
          : isEncore
          ? "bg-gradient-to-br from-rose-500/15 via-pink-500/10 to-rose-100/30 dark:from-rose-950/40 dark:via-slate-900/60 dark:to-slate-950 border-rose-300/40 dark:border-rose-700/40 shadow-rose-500/5"
          : isFamily
          ? "bg-gradient-to-br from-teal-500/15 via-emerald-500/10 to-teal-100/30 dark:from-teal-950/40 dark:via-slate-900/60 dark:to-slate-950 border-teal-300/40 dark:border-teal-700/40 shadow-teal-500/5"
          : "bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-amber-100/30 dark:from-amber-950/40 dark:via-slate-900/60 dark:to-slate-950 border-amber-300/40 dark:border-amber-700/40 shadow-amber-500/5"
      }`}
    >
      {/* Background ambient glowing orbs */}
      <div
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isSundayMode
            ? "bg-amber-400/25 dark:bg-amber-500/15"
            : isExegesis
            ? "bg-purple-400/20 dark:bg-purple-500/10"
            : isSolace
            ? "bg-sky-400/20 dark:bg-sky-500/10"
            : isMission
            ? "bg-indigo-400/20 dark:bg-indigo-500/10"
            : isEncore
            ? "bg-rose-400/20 dark:bg-rose-500/10"
            : isFamily
            ? "bg-teal-400/20 dark:bg-teal-500/10"
            : "bg-amber-400/20 dark:bg-amber-500/10"
        }`}
      />
      <div
        className={`absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isSundayMode
            ? "bg-orange-400/20 dark:bg-orange-500/10"
            : isExegesis
            ? "bg-indigo-400/20 dark:bg-indigo-500/10"
            : isSolace
            ? "bg-cyan-400/20 dark:bg-cyan-500/10"
            : isMission
            ? "bg-violet-400/20 dark:bg-violet-500/10"
            : isEncore
            ? "bg-pink-400/20 dark:bg-pink-500/10"
            : isFamily
            ? "bg-emerald-400/20 dark:bg-emerald-500/10"
            : "bg-orange-400/20 dark:bg-orange-500/10"
        }`}
      />

      {/* Top Header Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm shrink-0 ${
              isSundayMode
                ? "bg-[#1B365D] shadow-[#1B365D]/30"
                : isExegesis
                ? "bg-purple-700 shadow-purple-700/30"
                : isSolace
                ? "bg-sky-700 shadow-sky-700/30"
                : isMission
                ? "bg-indigo-700 shadow-indigo-700/30"
                : isEncore
                ? "bg-rose-700 shadow-rose-700/30"
                : isFamily
                ? "bg-teal-700 shadow-teal-700/30"
                : "bg-amber-600 shadow-amber-600/30"
            }`}
          >
            {isSundayMode ? (
              <Church className="w-3.5 h-3.5 text-amber-300" />
            ) : isExegesis ? (
              <ScrollText className="w-3.5 h-3.5" />
            ) : isSolace ? (
              <HeartHandshake className="w-3.5 h-3.5" />
            ) : isMission ? (
              <Compass className="w-3.5 h-3.5" />
            ) : isEncore ? (
              <Sun className="w-3.5 h-3.5" />
            ) : isFamily ? (
              <Users className="w-3.5 h-3.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>
              {isSundayMode
                ? "主日預備・赴會前收心"
                : isExegesis
                ? "釋經版・今日特推"
                : isSolace
                ? "微光版・今日特推"
                : isMission
                ? "宣教版・今日特推"
                : isEncore
                ? "樂齡版・今日特推"
                : isFamily
                ? "家庭版・今日特推"
                : "青年版・今日特推"}
            </span>
          </span>
          <span className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 font-medium flex items-center gap-1 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            {formatWeekDateRange(week)}・{isSundayMode ? "主日" : currentDay.dayLabel}
          </span>
        </div>

        {/* 6-Day + Sunday Prep quick switcher pill bar */}
        <div
          className={`w-full sm:w-auto grid ${
            sundayPrep ? "grid-cols-4" : "grid-cols-3"
          } sm:flex sm:flex-wrap items-center gap-1 bg-white/85 dark:bg-stone-900/85 p-1 rounded-2xl sm:rounded-full border border-stone-200/80 dark:border-stone-800 text-xs sm:text-sm max-w-full min-w-0`}
        >
          {week.days.map((d) => {
            const isSelected = d.id === selectedDayId;
            return (
              <button
                key={d.id}
                onClick={() => setUserSelectedDayId(d.id)}
                className={`px-2 sm:px-3 py-1.5 min-h-[38px] sm:min-h-[36px] rounded-xl sm:rounded-full transition font-medium cursor-pointer text-center whitespace-nowrap ${
                  isSelected
                    ? isExegesis
                      ? "bg-purple-700 text-white shadow-xs"
                      : isSolace
                      ? "bg-sky-700 text-white shadow-xs"
                      : isMission
                      ? "bg-indigo-700 text-white shadow-xs"
                      : isEncore
                      ? "bg-rose-700 text-white shadow-xs"
                      : isFamily
                      ? "bg-teal-700 text-white shadow-xs"
                      : "bg-amber-600 text-white shadow-xs"
                    : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
                }`}
              >
                {d.dayLabel}
              </button>
            );
          })}
          {sundayPrep && (
            <button
              onClick={() => setUserSelectedDayId("sun")}
              className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 min-h-[38px] sm:min-h-[36px] rounded-xl sm:rounded-full transition font-bold cursor-pointer whitespace-nowrap ${
                isSundayMode
                  ? "bg-[#1B365D] text-amber-300 shadow-xs"
                  : "text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50"
              }`}
            >
              <Church className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">主日預備</span>
              <span className="hidden sm:inline">主日</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {isSundayMode && sundayPrep ? (
        <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="inline-block text-xs sm:text-sm font-semibold tracking-wider px-2.5 py-0.5 rounded-md border text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800/80">
              {sundayPrep.scriptureRef}（全週綜覽）
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-stone-900 dark:text-stone-50 tracking-tight leading-snug">
              {sundayPrep.title}
            </h2>

            <blockquote className="my-3 pl-4 border-l-2 border-amber-600/70 bg-amber-50/50 dark:bg-stone-900/40 text-stone-700 dark:text-stone-300 text-sm sm:text-base italic line-clamp-2 py-1.5 pr-2 rounded-r-lg">
              {sundayPrep.goldenVerseText || sundayPrep.summary}
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-stone-600 dark:text-stone-400 pt-1">
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                {sundayPrep.estimatedReadingLabel}
              </span>
              <span className="flex items-center gap-1 font-medium">
                <Map className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                全章互動脈絡圖 ×{" "}
                {sundayPrep.prayerPsalm
                  ? `${sundayPrep.prayerPsalm.reference} 赴會禱告`
                  : "以詩篇赴會禱告"}
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col items-stretch justify-center gap-3">
            <Link
              href={`/sunday-prep/${sundayPrep.weekId}`}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl active:scale-[0.98] bg-[#1B365D] hover:bg-[#234575] text-white font-bold text-base shadow-lg shadow-[#1B365D]/30 transition group"
            >
              <span>進入主日預備</span>
              <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-amber-300/70 dark:border-amber-800/60 bg-white/75 dark:bg-stone-900/70 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 text-center">
              <Church className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>赴會前收心・輔助地方教會崇拜</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div
              className={`inline-block text-xs sm:text-sm font-semibold tracking-wider px-2.5 py-0.5 rounded-md border ${
                isExegesis
                  ? "text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800/80"
                  : isSolace
                  ? "text-sky-800 dark:text-sky-300 bg-sky-100/80 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80"
                  : isMission
                  ? "text-indigo-800 dark:text-indigo-300 bg-indigo-100/80 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80"
                  : isEncore
                  ? "text-rose-800 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80"
                  : isFamily
                  ? "text-teal-800 dark:text-teal-300 bg-teal-100/80 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800/80"
                  : "text-amber-700 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80"
              }`}
            >
              {currentDay.scriptureRef}
              {currentDay.scriptureVersion && currentDay.scriptureVersion !== "和合本"
                ? `（${currentDay.scriptureVersion}）`
                : ""}
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-stone-900 dark:text-stone-50 tracking-tight leading-snug">
              {currentDay.title}
            </h2>

            {/* Scripture preview quote */}
            <blockquote
              className={`my-3 pl-4 border-l-2 text-stone-700 dark:text-stone-300 text-sm sm:text-base italic line-clamp-2 py-1.5 pr-2 rounded-r-lg ${
                isExegesis
                  ? "border-purple-600/60 bg-purple-50/40 dark:bg-stone-900/40"
                  : isSolace
                  ? "border-sky-600/60 bg-sky-50/40 dark:bg-stone-900/40"
                  : isMission
                  ? "border-indigo-600/60 bg-indigo-50/40 dark:bg-stone-900/40"
                  : isEncore
                  ? "border-rose-600/60 bg-rose-50/40 dark:bg-stone-900/40"
                  : isFamily
                  ? "border-teal-600/60 bg-teal-50/40 dark:bg-stone-900/40"
                  : "border-amber-500/60 bg-amber-50/40 dark:bg-stone-900/40"
              }`}
            >
              {currentDay.goldenVerse}
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-stone-600 dark:text-stone-400 pt-1">
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                閱讀時間約 {currentDay.readTimeMinutes} 分鐘
              </span>
              <span className="flex items-center gap-1 font-medium">
                <BookMarked
                  className={`w-3.5 h-3.5 ${
                    isExegesis
                      ? "text-purple-600 dark:text-purple-400"
                      : isSolace
                      ? "text-sky-600 dark:text-sky-400"
                      : isMission
                      ? "text-indigo-600 dark:text-indigo-400"
                      : isEncore
                      ? "text-rose-600 dark:text-rose-400"
                      : isFamily
                      ? "text-teal-600 dark:text-teal-400"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                />
                {isExegesis
                  ? "包含原文句法、動詞體貌與神學命題收斂"
                  : isSolace
                  ? "包含希臘原文解析、病榻安慰與安息交託引導"
                  : "包含希臘原文解析與禱告導引"}
              </span>
            </div>
          </div>

          {/* Right CTA Actions */}
          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col items-stretch justify-center gap-3">
            <Link
              href={`/devotional/${week.version}/${week.id}/${currentDay.id}`}
              className={`flex items-center justify-center gap-2 px-6 py-4 rounded-2xl active:scale-[0.98] text-white font-bold text-base shadow-lg transition group ${
                isExegesis
                  ? "bg-purple-700 hover:bg-purple-600 shadow-purple-700/30 hover:shadow-purple-600/40"
                  : isSolace
                  ? "bg-sky-700 hover:bg-sky-600 shadow-sky-700/30 hover:shadow-sky-600/40"
                  : isMission
                  ? "bg-indigo-700 hover:bg-indigo-600 shadow-indigo-700/30 hover:shadow-indigo-600/40"
                  : isEncore
                  ? "bg-rose-700 hover:bg-rose-600 shadow-rose-700/30 hover:shadow-rose-600/40"
                  : isFamily
                  ? "bg-teal-700 hover:bg-teal-600 shadow-teal-700/30 hover:shadow-teal-600/40"
                  : "bg-amber-600 hover:bg-amber-500 shadow-amber-600/30 hover:shadow-amber-500/40"
              }`}
            >
              <span>開始靈修</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={handleToggleCheck}
              className={`flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border text-sm font-semibold transition cursor-pointer ${
                completed
                  ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
                  : "bg-white/80 dark:bg-stone-900/80 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${
                  completed ? "text-emerald-600 dark:text-emerald-400" : "text-stone-400"
                }`}
              />
              <span>{completed ? "今日已完成靈修" : "標記為已完成"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
