"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Church,
  Clock,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
  FileText,
  Type,
  Map,
  Star,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SundayPrep, SundayPrepMapNode } from "@/types/sunday-prep";
import { usePreferredVersion, useCompletedDays } from "@/lib/storage";

interface SundayPrepViewerProps {
  prep: SundayPrep;
  allPreps: SundayPrep[];
  prevPrep: SundayPrep | null;
  nextPrep: SundayPrep | null;
}

const VERSION_LABELS: Record<string, string> = {
  youth: "青年版",
  family: "家庭版",
  encore: "樂齡版",
  mission: "宣教版",
  solace: "微光版",
  exegesis: "釋經版",
};

function renderParagraphs(body: string) {
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((para, idx) => {
      const segments = para.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={idx} className="mb-4 last:mb-0">
          {segments.map((seg, sIdx) => {
            if (seg.startsWith("**") && seg.endsWith("**")) {
              return (
                <strong
                  key={sIdx}
                  className="font-semibold text-stone-900 dark:text-amber-100"
                >
                  {seg.slice(2, -2)}
                </strong>
              );
            }
            return <React.Fragment key={sIdx}>{seg}</React.Fragment>;
          })}
        </p>
      );
    });
}

function ChapterFlowMap({
  weekId,
  scriptureRef,
  nodes,
}: {
  weekId: string;
  scriptureRef: string;
  nodes: SundayPrepMapNode[];
}) {
  const [preferredVersion] = usePreferredVersion();
  const completedDays = useCompletedDays();

  // Group nodes into ordered phases while preserving sequence
  const phases = useMemo(() => {
    const groups: { name: string; items: SundayPrepMapNode[] }[] = [];
    for (const node of nodes) {
      const existing = groups.find((g) => g.name === node.phase);
      if (existing) {
        existing.items.push(node);
      } else {
        groups.push({ name: node.phase, items: [node] });
      }
    }
    return groups;
  }, [nodes]);

  const completedCount = nodes.filter(
    (n) =>
      Boolean(
        completedDays[`${preferredVersion}-${weekId}-${n.dayId}`] ||
          completedDays[`${weekId}-${n.dayId}`]
      )
  ).length;

  return (
    <section className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#1B365D]/10 dark:bg-amber-500/15 text-[#1B365D] dark:text-amber-400 flex items-center justify-center shrink-0">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
              全章脈絡圖：見樹也見林
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {scriptureRef} 週一至週六結構一覽・點擊任一節點可跳回「{VERSION_LABELS[preferredVersion] || "平日"}」複習當天靈修
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-stone-100 dark:bg-slate-800 text-xs font-medium text-stone-600 dark:text-stone-300">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>本週已完成 {completedCount} / {nodes.length} 天</span>
        </div>
      </div>

      {/* Phase Groups */}
      <div className="space-y-6">
        {phases.map((phase, pIdx) => (
          <div key={phase.name} className="space-y-3">
            {/* Phase Pill */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#1B365D]/8 dark:bg-slate-800 text-[#1B365D] dark:text-amber-300 border border-[#1B365D]/15 dark:border-slate-700">
                <span>{phase.name}</span>
              </span>
              <div className="h-px flex-1 bg-stone-200/80 dark:bg-slate-800" />
            </div>

            {/* Responsive Node Grid */}
            <div
              className={`grid grid-cols-1 gap-3 ${
                phase.items.length === 2
                  ? "md:grid-cols-2"
                  : phase.items.length === 3
                  ? "md:grid-cols-3"
                  : "md:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {phase.items.map((node, idx) => {
                const isDone = Boolean(
                  completedDays[`${preferredVersion}-${weekId}-${node.dayId}`] ||
                    completedDays[`${weekId}-${node.dayId}`]
                );
                const href = `/devotional/${preferredVersion}/${weekId}/${node.dayId}`;
                const isLastInPhase = idx === phase.items.length - 1;

                return (
                  <div key={node.dayId} className="relative flex flex-col">
                    <Link
                      href={href}
                      className={`group flex-1 flex flex-col justify-between rounded-2xl p-4 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                        node.isPivot
                          ? "bg-gradient-to-br from-amber-50 via-amber-50/70 to-orange-50/50 dark:from-amber-950/45 dark:via-amber-950/25 dark:to-slate-900 border-amber-400/90 dark:border-amber-500/70 ring-1 ring-amber-400/30 shadow-sm"
                          : "bg-stone-50/75 dark:bg-slate-800/45 border-stone-200/80 dark:border-slate-700/70 hover:border-amber-400 dark:hover:border-amber-600"
                      }`}
                    >
                      <div className="space-y-2.5">
                        {/* Top Row: Day + Scripture + Status */}
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                                node.isPivot
                                  ? "bg-amber-600 text-white"
                                  : "bg-[#1B365D] text-white dark:bg-slate-700 dark:text-amber-200"
                              }`}
                            >
                              {node.dayLabel}
                            </span>
                            <span className="text-xs font-mono font-semibold text-stone-500 dark:text-stone-400">
                              {node.scripture}
                            </span>
                          </div>

                          {isDone && (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                              aria-label="已完成本日靈修"
                            />
                          )}
                        </div>

                        {/* Pivot Badge */}
                        {node.isPivot && (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            <span>全章福音樞紐</span>
                          </div>
                        )}

                        {/* Node Title & One-line Note */}
                        <h3
                          className={`text-sm sm:text-[15px] font-bold leading-snug ${
                            node.isPivot
                              ? "text-amber-950 dark:text-amber-100"
                              : "text-stone-900 dark:text-stone-100"
                          }`}
                        >
                          {node.title}
                        </h3>
                        <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                          {node.note}
                        </p>
                      </div>

                      {/* Subtle Link Cue */}
                      <div className="mt-3 pt-2 border-t border-stone-200/60 dark:border-slate-700/50 flex items-center justify-between text-[11px] font-medium text-stone-400 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                        <span>複習本日靈修</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>

                    {/* Mobile vertical connector arrow between cards */}
                    {!isLastInPhase && (
                      <div className="flex md:hidden justify-center py-1 text-stone-300 dark:text-slate-700">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Phase Transition Arrow */}
            {pIdx < phases.length - 1 && (
              <div className="flex items-center justify-center pt-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-medium">
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>從恩典樞紐走向教會群體回應</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function SundayPrepViewer({
  prep,
  allPreps,
  prevPrep,
  nextPrep,
}: SundayPrepViewerProps) {
  const [largeFont, setLargeFont] = useState(false);

  const [mainTitle, subTitle] = prep.title.includes("——")
    ? prep.title.split("——", 2)
    : [prep.title, ""];

  const jumpToChapter = (chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden w-full bg-stone-50 dark:bg-slate-950 text-stone-800 dark:text-stone-200 transition-colors duration-200">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24 space-y-8">
        {/* Top Breadcrumb & Week Switcher */}
        <div className="flex items-center justify-between flex-wrap gap-3 text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>返回平日靈修</span>
          </Link>

          {allPreps.length > 1 && (
            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>歷週主日預備：</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {allPreps.slice(0, 5).map((item) => (
                  <Link
                    key={item.weekId}
                    href={`/sunday-prep/${item.weekId}`}
                    className={`px-2.5 py-1 rounded-full border transition-colors ${
                      item.weekId === prep.weekId
                        ? "bg-amber-600 text-white border-amber-600 font-semibold"
                        : "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 hover:border-amber-400"
                    }`}
                  >
                    {item.weekId}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B365D] via-[#224270] to-[#162B4A] text-white p-6 sm:p-10 shadow-xl shadow-[#1B365D]/15">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-5">
            {/* Metadata Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                <Church className="w-3.5 h-3.5" />
                <span>主日預備 · Sunday Prep</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-slate-100 border border-white/15">
                週次 {prep.weekId}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-slate-100 border border-white/15">
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>{prep.scriptureRef}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-slate-100 border border-white/15">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                <span>{prep.estimatedReadingLabel}</span>
              </span>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
                {mainTitle}
              </h1>
              {subTitle && (
                <p className="text-base sm:text-xl font-medium text-amber-200/95">
                  {subTitle}
                </p>
              )}
            </div>

            {/* Summary */}
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-3xl">
              {prep.summary}
            </p>

            {/* Church-First Gentle Notice */}
            <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 text-xs sm:text-sm text-amber-100/95 flex items-start gap-2.5 leading-relaxed">
              <Church className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <p>
                本欄目旨在協助你把週一至週六的經文拼回一張完整地圖、預備心走進主日崇拜，
                <strong className="font-semibold text-white">不取代地方教會的實體敬拜、聖餐與牧者講台</strong>
                。願主賜福你今天在所屬教會中的敬拜與團契。
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Chapter Flow Map (See Both the Trees and the Forest) */}
        {prep.chapterMap && prep.chapterMap.length > 0 && (
          <ChapterFlowMap
            weekId={prep.weekId}
            scriptureRef={prep.scriptureRef}
            nodes={prep.chapterMap}
          />
        )}

        {/* Golden Verse & Prayer Psalm Pair */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Golden Verse */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>本週核心金句</span>
                </span>
                {prep.goldenVerseBibliaUrl && (
                  <a
                    href={prep.goldenVerseBibliaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400 transition-colors"
                  >
                    <span>{prep.goldenVerseRef}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              {prep.goldenVerseText ? (
                <blockquote className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line font-serif">
                  {prep.goldenVerseText}
                </blockquote>
              ) : (
                <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  {prep.goldenVerseRef}
                </p>
              )}
            </div>
          </div>

          {/* Prayer Psalm */}
          {prep.prayerPsalm && (
            <div className="rounded-3xl bg-gradient-to-br from-amber-50/70 to-stone-50 dark:from-slate-900 dark:to-slate-900/90 border border-amber-200/70 dark:border-amber-800/40 p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B365D] dark:text-amber-300 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>赴會前禱讀詩篇</span>
                  </span>
                  {prep.prayerPsalm.bibliaUrl && (
                    <a
                      href={prep.prayerPsalm.bibliaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400 transition-colors"
                    >
                      <span>{prep.prayerPsalm.reference}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                  {prep.prayerPsalm.theme}
                </p>
                {prep.prayerPsalm.text && (
                  <blockquote className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line font-serif">
                    {prep.prayerPsalm.text}
                  </blockquote>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Reading Outline / Chapter Quick-Jump Card */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>本週綜覽導覽（點擊快速跳轉）</span>
            </div>
            <span className="text-xs text-stone-400 dark:text-stone-500">
              全文約 {prep.totalPureChineseChars.toLocaleString()} 字・{prep.estimatedReadingLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {prep.chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-stone-50/80 dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-700/60 hover:border-amber-400 dark:hover:border-amber-600 text-stone-700 dark:text-stone-200 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                    {ch.index}
                  </span>
                  <span className="text-sm font-medium truncate">{ch.title}</span>
                </div>
                <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0">
                  {ch.estimatedReadingMinutes} 分
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Full Article Reader */}
        <section
          id="reading-start"
          className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 sm:p-10 shadow-sm space-y-8 scroll-mt-20"
        >
          <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-stone-200/70 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                全週綜覽與赴會預備
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setLargeFont((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="切換閱讀字體大小"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{largeFont ? "切換標準字體" : "放大字體"}</span>
            </button>
          </div>

          <div className="space-y-10">
            {prep.chapters.map((ch, idx) => {
              const isPrayerChapter = idx === prep.chapters.length - 1;
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className={`scroll-mt-24 rounded-2xl ${
                    isPrayerChapter
                      ? "bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-5 sm:p-7"
                      : ""
                  }`}
                >
                  <h3 className="text-lg sm:text-xl font-bold text-[#1B365D] dark:text-amber-300 leading-snug mb-4">
                    {ch.title}
                  </h3>

                  <div
                    className={`text-stone-700 dark:text-stone-300 leading-[1.9] ${
                      largeFont ? "text-lg sm:text-xl" : "text-base sm:text-[17px]"
                    }`}
                  >
                    {renderParagraphs(ch.body)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Week Navigation */}
        <nav className="flex items-center justify-between gap-4 pt-2">
          {prevPrep ? (
            <Link
              href={`/sunday-prep/${prevPrep.weekId}`}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 hover:border-amber-400 transition-colors max-w-[48%]"
            >
              <ChevronLeft className="w-4 h-4 text-amber-600 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs text-stone-500 dark:text-stone-400">上一週主日預備</div>
                <div className="text-sm font-semibold truncate">{prevPrep.weekId}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextPrep ? (
            <Link
              href={`/sunday-prep/${nextPrep.weekId}`}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 hover:border-amber-400 transition-colors max-w-[48%] text-right"
            >
              <div className="min-w-0">
                <div className="text-xs text-stone-500 dark:text-stone-400">下一週主日預備</div>
                <div className="text-sm font-semibold truncate">{nextPrep.weekId}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-600 shrink-0" />
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 hover:border-amber-400 text-sm font-medium text-stone-700 dark:text-stone-200 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-amber-600" />
              <span>回到平日六軌靈修</span>
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
