"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Headphones,
  BookOpen,
  Church,
  Clock,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ListMusic,
  Sparkles,
  FileText,
  Type,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SundayPrep } from "@/types/sunday-prep";

interface SundayPrepViewerProps {
  prep: SundayPrep;
  allPreps: SundayPrep[];
  prevPrep: SundayPrep | null;
  nextPrep: SundayPrep | null;
}

const SPEED_OPTIONS = [0.85, 1.0, 1.15, 1.25, 1.5];

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function renderParagraphs(body: string) {
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((para, idx) => {
      // Support **bold** inline highlights cleanly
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

export function SundayPrepViewer({
  prep,
  allPreps,
  prevPrep,
  nextPrep,
}: SundayPrepViewerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerCardRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(prep.estimatedDurationSeconds);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [audioAvailable, setAudioAvailable] = useState(prep.hasAudio);
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  // Split title on "——" for elegant typographic hierarchy
  const [mainTitle, subTitle] = prep.title.includes("——")
    ? prep.title.split("——", 2)
    : [prep.title, ""];

  // Determine active chapter based on currentTime
  const activeChapterIndex = React.useMemo(() => {
    if (!audioAvailable || currentTime === 0) return -1;
    let active = 0;
    for (let i = 0; i < prep.chapters.length; i++) {
      if (currentTime >= prep.chapters[i].startSec) {
        active = i;
      }
    }
    return active;
  }, [audioAvailable, currentTime, prep.chapters]);

  // Sticky mini-player visibility
  useEffect(() => {
    if (!playerCardRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStickyVisible(!entry.isIntersecting && isPlaying);
      },
      { threshold: 0.1 }
    );
    observer.observe(playerCardRef.current);
    return () => observer.disconnect();
  }, [isPlaying]);

  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setAudioAvailable(true);
    }
  }, []);

  const handleEnded = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleError = useCallback(() => {
    setAudioAvailable(false);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current || !audioAvailable) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isPlaying, audioAvailable]);

  const handleSkip = useCallback((seconds: number) => {
    if (!audioRef.current) return;
    const maxDur = audioRef.current.duration || duration || 0;
    const target = Math.min(Math.max(0, audioRef.current.currentTime + seconds), maxDur);
    audioRef.current.currentTime = target;
    setCurrentTime(target);
  }, [duration]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = target;
      setCurrentTime(target);
    }
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  const jumpToChapter = (chapterIndex: number) => {
    const chapter = prep.chapters[chapterIndex];
    if (!chapter) return;

    if (audioAvailable && audioRef.current) {
      audioRef.current.currentTime = chapter.startSec;
      setCurrentTime(chapter.startSec);
      if (!isPlaying) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    } else {
      const el = document.getElementById(chapter.id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Lockscreen MediaSession support
  useEffect(() => {
    if ("mediaSession" in navigator && isPlaying) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: prep.title,
        artist: "靈修推基古 · 主日預備",
        album: `${prep.weekId} · ${prep.scriptureRef}`,
      });
      navigator.mediaSession.setActionHandler("play", () => {
        audioRef.current?.play();
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        audioRef.current?.pause();
        setIsPlaying(false);
      });
      navigator.mediaSession.setActionHandler("seekbackward", () => handleSkip(-15));
      navigator.mediaSession.setActionHandler("seekforward", () => handleSkip(15));
    }
  }, [prep.title, prep.weekId, prep.scriptureRef, isPlaying, handleSkip]);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-stone-800 dark:text-stone-200 transition-colors duration-200">
      <Navbar />

      {audioAvailable && (
        <audio
          ref={audioRef}
          src={prep.audioUrl}
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
          onError={handleError}
        />
      )}

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24 space-y-8">
        {/* Top Breadcrumb & Back Link */}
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
                <span>{prep.estimatedDurationLabel}</span>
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

        {/* Audio Player + Chapter Navigator Card */}
        <section
          ref={playerCardRef}
          className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6"
        >
          {audioAvailable ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-base text-stone-900 dark:text-stone-100">
                      赴會前語音伴讀
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {activeChapterIndex >= 0
                        ? `正在播放：${prep.chapters[activeChapterIndex]?.title}`
                        : "適合主日早晨出門前、通勤路上或週六晚間收心聆聽"}
                    </p>
                  </div>
                </div>

                {/* Speed Controls */}
                <div className="flex items-center gap-1 bg-stone-100 dark:bg-slate-800 p-1 rounded-xl">
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleRateChange(rate)}
                      className={`px-2 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        playbackRate === rate
                          ? "bg-amber-600 text-white font-semibold shadow-xs"
                          : "text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-slate-700"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrubber */}
              <div className="space-y-1.5">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-2 bg-stone-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-600 dark:accent-amber-400"
                />
                <div className="flex justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Transport Controls */}
              <div className="flex items-center justify-center gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => handleSkip(-15)}
                  className="p-3 rounded-full text-stone-600 dark:text-stone-300 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer"
                  title="後退 15 秒"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-14 h-14 rounded-full bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center shadow-lg shadow-amber-600/25 transition-transform active:scale-95 cursor-pointer"
                  title={isPlaying ? "暫停" : "播放"}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleSkip(15)}
                  className="p-3 rounded-full text-stone-600 dark:text-stone-300 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer"
                  title="快進 15 秒"
                >
                  <RotateCw className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100">
                    語音伴讀製作中 · 完整預備文稿已就緒
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                    本週約 {prep.totalPureChineseChars.toLocaleString()} 字（{prep.estimatedDurationLabel}），您可以先透過下方章節導覽與逐字稿安靜預備心。
                  </p>
                </div>
              </div>
              <a
                href="#transcript-start"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>開始閱讀</span>
              </a>
            </div>
          )}

          {/* Chapter List */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <ListMusic className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>
                章節導覽（{prep.chapters.length} 段
                {audioAvailable ? "・點擊可跳轉播放" : "・點擊跳轉閱讀"}）
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {prep.chapters.map((ch, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "bg-amber-50 dark:bg-amber-950/35 border-amber-400 dark:border-amber-600 text-amber-950 dark:text-amber-100 shadow-xs"
                        : "bg-stone-50/70 dark:bg-slate-800/50 border-stone-200/70 dark:border-slate-700/60 hover:border-amber-300 dark:hover:border-amber-700 text-stone-700 dark:text-stone-200"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-amber-600 text-white"
                            : "bg-stone-200/80 dark:bg-slate-700 text-stone-600 dark:text-stone-300"
                        }`}
                      >
                        {ch.index}
                      </span>
                      <span className="text-sm font-medium truncate">{ch.title}</span>
                    </div>
                    <span className="text-xs font-mono text-stone-500 dark:text-stone-400 shrink-0">
                      {audioAvailable ? formatTime(ch.startSec) : `約 ${Math.max(1, Math.round(ch.estimatedSeconds / 60))} 分`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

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

        {/* Full Transcript Section */}
        <section
          id="transcript-start"
          className="rounded-3xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8 scroll-mt-20"
        >
          <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-stone-200/70 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                完整預備逐字稿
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
              const isActive = idx === activeChapterIndex;
              const isPrayerChapter = idx === prep.chapters.length - 1;
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className={`scroll-mt-24 rounded-2xl transition-colors ${
                    isPrayerChapter
                      ? "bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-5 sm:p-7"
                      : isActive
                      ? "bg-amber-50/40 dark:bg-amber-950/15 -mx-3 px-3 py-3"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#1B365D] dark:text-amber-300 leading-snug">
                      {ch.title}
                    </h3>
                    {audioAvailable && (
                      <button
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors shrink-0 cursor-pointer"
                        title="從此段開始播放"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{formatTime(ch.startSec)}</span>
                      </button>
                    )}
                  </div>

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

      {/* Sticky Mini-Player */}
      {isStickyVisible && isPlaying && audioAvailable && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-lg">
          <div className="bg-[#1B365D]/95 backdrop-blur-md text-white rounded-full px-4 py-2.5 shadow-2xl border border-white/15 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-semibold truncate">{mainTitle}</div>
              <div className="text-xs text-amber-200 font-mono flex items-center gap-1.5">
                <span>{formatTime(currentTime)}</span>
                <span>/</span>
                <span>{formatTime(duration)}</span>
                <span className="opacity-60">•</span>
                <span>{playbackRate}x</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSkip(15)}
              className="p-2 text-slate-200 hover:text-white cursor-pointer"
              title="快進 15 秒"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
