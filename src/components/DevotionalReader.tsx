"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Home,
  BookOpen,
  BookMarked,
  ExternalLink,
  Clock,
  CheckCircle2,
  Sparkles,
  HandHeart,
  Users,
  Sparkle,
  Sun,
  Compass,
  HeartHandshake,
  ScrollText
} from "lucide-react";
import { marked } from "marked";
import { DevotionalDay, DevotionalWeek, DevotionalVersion } from "@/types/devotional";
import { getAdjacentDay } from "@/lib/devotional-service";
import { setStoredVersion } from "@/lib/storage";
import { ExtendedStudySection } from "@/components/ExtendedStudySection";
import { JournalBox } from "@/components/JournalBox";
import { PrayerAmenButton } from "@/components/PrayerAmenButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BibliographyCard } from "@/components/BibliographyCard";
import { getBibliographyByScripture } from "@/lib/books-service";
import { AudioPlayer } from "@/components/AudioPlayer";
import { TextSelectionToolbar } from "@/components/TextSelectionToolbar";
import { SanctificationArchitectureChart } from "@/components/charts/SanctificationArchitectureChart";
import { CovenantChiasmChart } from "@/components/charts/CovenantChiasmChart";
import { ComfortRelayChart } from "@/components/charts/ComfortRelayChart";
import { TwoSorrowsDiscourseChart } from "@/components/charts/TwoSorrowsDiscourseChart";
import { RepentanceCascadeChart } from "@/components/charts/RepentanceCascadeChart";
import { CovenantReconciliationChart } from "@/components/charts/CovenantReconciliationChart";
import { DiatribeBoomerangChart } from "@/components/charts/DiatribeBoomerangChart";
import { KindnessVsWrathTreasuryChart } from "@/components/charts/KindnessVsWrathTreasuryChart";
import { TwoPathwaysRetributionChart } from "@/components/charts/TwoPathwaysRetributionChart";
import { ImpartialityChiasmChart } from "@/components/charts/ImpartialityChiasmChart";
import { LawHearingDoingChart } from "@/components/charts/LawHearingDoingChart";
import { InnerCourtroomGospelChart } from "@/components/charts/InnerCourtroomGospelChart";
import { MacedonianGraceParadoxChart } from "@/components/charts/MacedonianGraceParadoxChart";
import { ChristologicalExchangePivotChart } from "@/components/charts/ChristologicalExchangePivotChart";
import { WillingnessCompletionBalanceChart } from "@/components/charts/WillingnessCompletionBalanceChart";
import { MannaEqualityCirculationChart } from "@/components/charts/MannaEqualityCirculationChart";
import { DualIntegrityStewardshipChart } from "@/components/charts/DualIntegrityStewardshipChart";
import { ApostlesGloryChristChart } from "@/components/charts/ApostlesGloryChristChart";
import { ParaleipsisZealIgnitionChart } from "@/components/charts/ParaleipsisZealIgnitionChart";
import { BlessingVsAvaricePrepChart } from "@/components/charts/BlessingVsAvaricePrepChart";
import { SowingChiasmCheerfulGiverChart } from "@/components/charts/SowingChiasmCheerfulGiverChart";
import { AllGraceAutarkeiaPsalmChart } from "@/components/charts/AllGraceAutarkeiaPsalmChart";
import { SeedBreadIsaiahHarvestChart } from "@/components/charts/SeedBreadIsaiahHarvestChart";
import { PriestlyLeitourgiaDoxologyChart } from "@/components/charts/PriestlyLeitourgiaDoxologyChart";
import { MeeknessIronyAppealChart } from "@/components/charts/MeeknessIronyAppealChart";
import { SpiritualWarfareSiegeChart } from "@/components/charts/SpiritualWarfareSiegeChart";
import { AuthorityEdificationConsistencyChart } from "@/components/charts/AuthorityEdificationConsistencyChart";
import { SelfComparisonChiasmChart } from "@/components/charts/SelfComparisonChiasmChart";
import { ApostolicKanonChiasmChart } from "@/components/charts/ApostolicKanonChiasmChart";
import { BoastInLordDokimosChart } from "@/components/charts/BoastInLordDokimosChart";
import { GodlyJealousyEveChart } from "@/components/charts/GodlyJealousyEveChart";
import { FreeGospelPatronageChart } from "@/components/charts/FreeGospelPatronageChart";
import { AngelOfLightMasqueradeChart } from "@/components/charts/AngelOfLightMasqueradeChart";
import { FoolSpeechRingAbuseChart } from "@/components/charts/FoolSpeechRingAbuseChart";
import { PeristasisHardshipClimaxChart } from "@/components/charts/PeristasisHardshipClimaxChart";
import { CoronaMuralisBasketChart } from "@/components/charts/CoronaMuralisBasketChart";
import { Cor2Ch12ParadiseRestraintChart } from "@/components/charts/Cor2Ch12ParadiseRestraintChart";
import { Cor2Ch12ThornGethsemaneChart } from "@/components/charts/Cor2Ch12ThornGethsemaneChart";
import { Cor2Ch12WeaknessPowerChart } from "@/components/charts/Cor2Ch12WeaknessPowerChart";
import { Cor2Ch12ApostolicSignsChart } from "@/components/charts/Cor2Ch12ApostolicSignsChart";
import { Cor2Ch12FatherlyEdificationChart } from "@/components/charts/Cor2Ch12FatherlyEdificationChart";
import { Cor2Ch12CourtroomMourningChart } from "@/components/charts/Cor2Ch12CourtroomMourningChart";
import { Luke2CensusDavidChart } from "@/components/charts/Luke2CensusDavidChart";
import { Luke2KatalymaMangerChart } from "@/components/charts/Luke2KatalymaMangerChart";
import { Luke2ShepherdsTitlesChart } from "@/components/charts/Luke2ShepherdsTitlesChart";
import { Luke2HeavenlyHostPeaceChart } from "@/components/charts/Luke2HeavenlyHostPeaceChart";
import { Luke2RhemaWitnessesChart } from "@/components/charts/Luke2RhemaWitnessesChart";
import { Luke2MaryShepherdsResponseChart } from "@/components/charts/Luke2MaryShepherdsResponseChart";
import { Isa41CourtroomIdolsChart } from "@/components/charts/Isa41CourtroomIdolsChart";
import { Isa41ChosenServantPromiseChart } from "@/components/charts/Isa41ChosenServantPromiseChart";
import { Isa41EnemiesVanishRightHandChart } from "@/components/charts/Isa41EnemiesVanishRightHandChart";
import { Isa41WormThreshingSledgeChart } from "@/components/charts/Isa41WormThreshingSledgeChart";
import { Isa41DesertNewCreationChart } from "@/components/charts/Isa41DesertNewCreationChart";
import { Isa41FinalTrialWindTohuChart } from "@/components/charts/Isa41FinalTrialWindTohuChart";
import { ResponsiveChartWrapper } from "@/components/ResponsiveChartWrapper";

interface DevotionalReaderProps {
  week: DevotionalWeek;
  day: DevotionalDay;
}

export function DevotionalReader({ week, day }: DevotionalReaderProps) {
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xlarge">(
    week.version === "encore" || week.version === "solace" ? "xlarge" : "large"
  );
  const [showPrayerPsalm, setShowPrayerPsalm] = useState(false);

  React.useEffect(() => {
    setShowPrayerPsalm(false);
  }, [week.id, day.id]);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem("qt_font_size");
      if (saved === "normal" || saved === "large" || saved === "xlarge") {
        setFontSize(saved);
      } else {
        setFontSize(week.version === "encore" || week.version === "solace" ? "xlarge" : "large");
      }
    } catch {}
  }, [week.version]);

  React.useEffect(() => {
    if (week.version) {
      setStoredVersion(week.version);
    }
  }, [week.version]);

  const handleSetFontSize = (size: "normal" | "large" | "xlarge") => {
    setFontSize(size);
    try {
      localStorage.setItem("qt_font_size", size);
    } catch {}
  };

  const isFamily = week.version === "family";
  const isEncore = week.version === "encore";
  const isMission = week.version === "mission";
  const isSolace = week.version === "solace";
  const isExegesis = week.version === "exegesis";

  const chartMap: Record<string, React.ReactNode> = {
    "sanctification-architecture": <SanctificationArchitectureChart />,
    "covenant-chiasm": <CovenantChiasmChart />,
    "comfort-relay": <ComfortRelayChart />,
    "two-sorrows": <TwoSorrowsDiscourseChart />,
    "repentance-cascade": <RepentanceCascadeChart />,
    "covenant-reconciliation": <CovenantReconciliationChart />,
    "diatribe-boomerang": <DiatribeBoomerangChart />,
    "kindness-vs-wrath-treasury": <KindnessVsWrathTreasuryChart />,
    "two-pathways-retribution": <TwoPathwaysRetributionChart />,
    "impartiality-chiasm": <ImpartialityChiasmChart />,
    "law-hearing-doing": <LawHearingDoingChart />,
    "inner-courtroom-gospel": <InnerCourtroomGospelChart />,
    "macedonian-grace-paradox": <MacedonianGraceParadoxChart />,
    "christological-exchange-pivot": <ChristologicalExchangePivotChart />,
    "willingness-completion-balance": <WillingnessCompletionBalanceChart />,
    "manna-equality-circulation": <MannaEqualityCirculationChart />,
    "dual-integrity-stewardship": <DualIntegrityStewardshipChart />,
    "apostles-glory-christ": <ApostlesGloryChristChart />,
    "paraleipsis-zeal-ignition": <ParaleipsisZealIgnitionChart />,
    "blessing-vs-avarice-prep": <BlessingVsAvaricePrepChart />,
    "sowing-chiasm-cheerful-giver": <SowingChiasmCheerfulGiverChart />,
    "all-grace-autarkeia-psalm": <AllGraceAutarkeiaPsalmChart />,
    "seed-bread-isaiah-harvest": <SeedBreadIsaiahHarvestChart />,
    "priestly-leitourgia-doxology": <PriestlyLeitourgiaDoxologyChart />,
    "meekness-irony-appeal": <MeeknessIronyAppealChart />,
    "spiritual-warfare-siege": <SpiritualWarfareSiegeChart />,
    "authority-edification-consistency": <AuthorityEdificationConsistencyChart />,
    "self-comparison-chiasm": <SelfComparisonChiasmChart />,
    "apostolic-kanon-chiasm": <ApostolicKanonChiasmChart />,
    "boast-in-lord-dokimos": <BoastInLordDokimosChart />,
    "godly-jealousy-eve": <GodlyJealousyEveChart />,
    "free-gospel-patronage": <FreeGospelPatronageChart />,
    "angel-of-light-masquerade": <AngelOfLightMasqueradeChart />,
    "fool-speech-ring-abuse": <FoolSpeechRingAbuseChart />,
    "peristasis-hardship-climax": <PeristasisHardshipClimaxChart />,
    "corona-muralis-basket": <CoronaMuralisBasketChart />,
    "cor2-ch12-paradise-restraint": <Cor2Ch12ParadiseRestraintChart />,
    "cor2-ch12-thorn-gethsemane": <Cor2Ch12ThornGethsemaneChart />,
    "cor2-ch12-weakness-power": <Cor2Ch12WeaknessPowerChart />,
    "cor2-ch12-apostolic-signs": <Cor2Ch12ApostolicSignsChart />,
    "cor2-ch12-fatherly-edification": <Cor2Ch12FatherlyEdificationChart />,
    "cor2-ch12-courtroom-mourning": <Cor2Ch12CourtroomMourningChart />,
    "luke2-census-david": <Luke2CensusDavidChart />,
    "luke2-katalyma-manger": <Luke2KatalymaMangerChart />,
    "luke2-shepherds-titles": <Luke2ShepherdsTitlesChart />,
    "luke2-heavenly-host-peace": <Luke2HeavenlyHostPeaceChart />,
    "luke2-rhema-witnesses": <Luke2RhemaWitnessesChart />,
    "luke2-mary-shepherds-response": <Luke2MaryShepherdsResponseChart />,
    "isa41-courtroom-idols": <Isa41CourtroomIdolsChart />,
    "isa41-chosen-servant-promise": <Isa41ChosenServantPromiseChart />,
    "isa41-enemies-vanish-right-hand": <Isa41EnemiesVanishRightHandChart />,
    "isa41-worm-threshing-sledge": <Isa41WormThreshingSledgeChart />,
    "isa41-desert-new-creation": <Isa41DesertNewCreationChart />,
    "isa41-final-trial-wind-tohu": <Isa41FinalTrialWindTohuChart />,
  };

  const exegesisDayChartFallback: Record<string, React.ReactNode> = {
    mon: <SanctificationArchitectureChart />,
    tue: <CovenantChiasmChart />,
    wed: <ComfortRelayChart />,
    thu: <TwoSorrowsDiscourseChart />,
    fri: <RepentanceCascadeChart />,
    sat: <CovenantReconciliationChart />,
  };
  const versionLabel = isExegesis
    ? "釋經版"
    : isSolace
    ? "微光版"
    : isMission
    ? "宣教版"
    : isEncore
    ? "樂齡版"
    : isFamily
    ? "家庭版"
    : "青年版";
  const readerThemeClass = isExegesis
    ? "exegesis-reader"
    : isSolace
    ? "solace-reader"
    : isMission
    ? "mission-reader"
    : isEncore
    ? "encore-reader"
    : isFamily
    ? "family-reader"
    : "youth-reader";

  const versionOptions: {
    id: DevotionalVersion;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
  }[] = [
    { id: "youth", label: "青年版", Icon: Sparkle, iconColor: "text-amber-500" },
    { id: "family", label: "家庭版", Icon: Users, iconColor: "text-teal-600" },
    { id: "encore", label: "樂齡版", Icon: Sun, iconColor: "text-rose-600" },
    { id: "mission", label: "宣教版", Icon: Compass, iconColor: "text-indigo-600" },
    { id: "solace", label: "微光版", Icon: HeartHandshake, iconColor: "text-sky-600" },
    { id: "exegesis", label: "釋經版", Icon: ScrollText, iconColor: "text-purple-600" },
  ];

  const messageHtml = React.useMemo(() => {
    return marked.parse(day.message, { breaks: true }) as string;
  }, [day.message]);

  const currentBiblio = React.useMemo(() => {
    return getBibliographyByScripture(day.scriptureRef || week.book);
  }, [day.scriptureRef, week.book]);

  // Find previous and next days (including cross-week navigation)
  const { prev: adjacentPrev, next: adjacentNext } = React.useMemo(() => {
    return getAdjacentDay(week.version, week.id, day.id);
  }, [week.version, week.id, day.id]);

  // Font size classes - 預設為「中」字級 (large)，樂齡與微光預設為「大」字級 (xlarge)
  const fontClasses = {
    normal: "text-base leading-relaxed sm:leading-loose",
    large: "text-lg leading-relaxed sm:leading-loose",
    xlarge: "text-xl leading-loose"
  }[fontSize];

  const meditationClasses = {
    normal: "text-sm sm:text-base leading-relaxed font-medium",
    large: "text-base sm:text-lg leading-relaxed font-medium",
    xlarge: "text-lg sm:text-xl leading-loose font-medium",
  }[fontSize];

  const prayerClasses = {
    normal: "text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-3",
    large: "text-base sm:text-lg leading-relaxed sm:leading-loose whitespace-pre-line space-y-3",
    xlarge: "text-lg sm:text-xl leading-loose whitespace-pre-line space-y-4",
  }[fontSize];

  return (
    <article className="w-full min-w-0 max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 overflow-x-clip">
      {/* Top Breadcrumb & Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-stone-500 dark:text-stone-400 pb-3 border-b border-stone-200 dark:border-stone-800">
        <nav className="flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-stone-900 dark:hover:text-stone-100 flex items-center gap-1 font-medium">
            <Home className="w-3.5 h-3.5" />
            <span>首頁</span>
          </Link>
          <span>/</span>
          <Link href="/archive" className="hover:text-stone-900 dark:hover:text-stone-100 font-medium">
            歷週存檔
          </Link>
          <span>/</span>
          <span className="font-semibold text-stone-800 dark:text-stone-200">{versionLabel}</span>
          <span>/</span>
          <span className="font-semibold text-stone-800 dark:text-stone-200">{day.dayLabel}</span>
        </nav>

        {/* Six-Track Version Switcher & Reader Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between sm:justify-end gap-2 sm:gap-2.5 w-full sm:w-auto">
          {/* Quick Version Switcher for this day */}
          <div className="grid grid-cols-3 sm:flex items-center gap-1 bg-stone-100 dark:bg-stone-800/80 p-1 sm:p-0.5 rounded-2xl sm:rounded-full border border-stone-200 dark:border-stone-700 w-full sm:w-auto shrink-0">
            {versionOptions.map((opt) => {
              const active = opt.id === week.version;
              return (
                <Link
                  key={opt.id}
                  href={`/devotional/${opt.id}/${week.id}/${day.id}`}
                  className={`flex items-center justify-center gap-1 px-1.5 sm:px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[34px] rounded-full text-xs sm:text-[13px] font-semibold transition whitespace-nowrap ${
                    active
                      ? opt.id === "exegesis"
                        ? "bg-purple-700 text-white shadow-xs"
                        : opt.id === "solace"
                        ? "bg-sky-700 text-white shadow-xs"
                        : opt.id === "mission"
                        ? "bg-indigo-700 text-white shadow-xs"
                        : opt.id === "encore"
                        ? "bg-rose-700 text-white shadow-xs"
                        : opt.id === "family"
                        ? "bg-teal-700 text-white shadow-xs"
                        : "bg-amber-600 text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
                  }`}
                  title={`查看${opt.label}的靈修信息`}
                >
                  <span className="hidden sm:inline-flex">
                    <opt.Icon className={`w-3.5 h-3.5 ${active ? "text-white" : opt.iconColor}`} />
                  </span>
                  <span>{opt.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 shrink-0">
            {/* Font size switcher */}
            <div className="flex items-center bg-stone-100 dark:bg-stone-800/80 rounded-lg p-0.5 border border-stone-200 dark:border-stone-700">
              <button
                onClick={() => handleSetFontSize("normal")}
                className={`px-3 py-1.5 min-h-[38px] sm:min-h-[32px] rounded text-xs sm:text-sm font-semibold cursor-pointer ${
                  fontSize === "normal"
                    ? "bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500"
                }`}
              >
                小
              </button>
              <button
                onClick={() => handleSetFontSize("large")}
                className={`px-3 py-1.5 min-h-[38px] sm:min-h-[32px] rounded text-xs sm:text-sm font-semibold cursor-pointer ${
                  fontSize === "large"
                    ? "bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500"
                }`}
              >
                中
              </button>
              <button
                onClick={() => handleSetFontSize("xlarge")}
                className={`px-3 py-1.5 min-h-[38px] sm:min-h-[32px] rounded text-xs sm:text-sm font-semibold cursor-pointer ${
                  fontSize === "xlarge"
                    ? "bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500"
                }`}
              >
                大
              </button>
            </div>

            <ThemeToggle
              iconSize="sm"
              className="p-1.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Hero Title Section */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm ${
              isExegesis
                ? "bg-purple-700 shadow-purple-700/20"
                : isSolace
                ? "bg-sky-700 shadow-sky-700/20"
                : isMission
                ? "bg-indigo-700 shadow-indigo-700/20"
                : isEncore
                ? "bg-rose-700 shadow-rose-700/20"
                : isFamily
                ? "bg-teal-700 shadow-teal-700/20"
                : "bg-amber-600 shadow-amber-600/20"
            }`}
          >
            {`${versionLabel}・${day.dayLabel}`}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${
              isExegesis
                ? "text-purple-800 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800"
                : isSolace
                ? "text-sky-800 dark:text-sky-300 bg-sky-100/70 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800"
                : isMission
                ? "text-indigo-800 dark:text-indigo-300 bg-indigo-100/70 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800"
                : isEncore
                ? "text-rose-800 dark:text-rose-300 bg-rose-100/70 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800"
                : isFamily
                ? "text-teal-800 dark:text-teal-300 bg-teal-100/70 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800"
                : "text-amber-700 dark:text-amber-400 bg-amber-100/70 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800"
            }`}
          >
            {day.scriptureRef}
            {day.scriptureVersion && day.scriptureVersion !== "和合本" ? `（${day.scriptureVersion}）` : ""}
          </span>
          <span className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            閱讀時間約 {day.readTimeMinutes} 分鐘
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 dark:text-stone-50 tracking-tight leading-snug sm:leading-tight">
          {day.title}
        </h1>
      </header>

      {/* 1. Scripture Reading Card */}
      <section
        className={`rounded-3xl p-6 sm:p-8 border relative overflow-hidden shadow-xs ${
          isExegesis
            ? "bg-purple-500/5 dark:bg-purple-950/20 border-purple-300/50 dark:border-purple-700/40"
            : isSolace
            ? "bg-sky-500/5 dark:bg-sky-950/20 border-sky-300/50 dark:border-sky-700/40"
            : isMission
            ? "bg-indigo-500/5 dark:bg-indigo-950/20 border-indigo-300/50 dark:border-indigo-700/40"
            : isEncore
            ? "bg-rose-500/5 dark:bg-rose-950/20 border-rose-300/50 dark:border-rose-700/40"
            : isFamily
            ? "bg-teal-500/5 dark:bg-teal-950/20 border-teal-300/50 dark:border-teal-700/40"
            : "bg-amber-500/5 dark:bg-amber-950/20 border-amber-300/50 dark:border-amber-700/40"
        }`}
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen
            className={`w-5 h-5 shrink-0 ${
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
          <h3 className="font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">今日經文</h3>
        </div>
        <blockquote className="text-lg sm:text-xl font-serif text-stone-900 dark:text-stone-100 leading-relaxed font-semibold">
          {day.scriptureText.replace(/^[「"“]|["”」]$/g, "")}
        </blockquote>
      </section>

      {/* 2. Deep Devotional Message */}
      <section className="space-y-6">
        <AudioPlayer
          audioUrl={day.audioUrl}
          hasAudio={day.hasAudio}
          version={week.version}
          dayTitle={day.title}
          dayLabel={day.dayLabel}
        />

        {(() => {
          if (!messageHtml.includes("<!-- CHART:")) {
            return (
              <>
                <div
                  className={`max-w-none text-stone-900 dark:text-stone-100 markdown-content ${readerThemeClass} ${fontClasses}`}
                  dangerouslySetInnerHTML={{ __html: messageHtml }}
                />
                {isExegesis && exegesisDayChartFallback[day.id] && (
                  <ResponsiveChartWrapper title={day.title}>
                    {exegesisDayChartFallback[day.id]}
                  </ResponsiveChartWrapper>
                )}
              </>
            );
          }

          const renderedChartIds = new Set<string>();
          return messageHtml.split(/(<!--\s*CHART:[a-z0-9-]+\s*-->)/g).map((part, idx) => {
            const match = part.match(/<!--\s*CHART:([a-z0-9-]+)\s*-->/);
            if (match) {
              const chartId = match[1];
              if (renderedChartIds.has(chartId)) return null;
              renderedChartIds.add(chartId);
              const chartNode = chartMap[chartId];
              if (!chartNode) return null;
              return (
                <ResponsiveChartWrapper key={idx} title={day.title}>
                  {chartNode}
                </ResponsiveChartWrapper>
              );
            }
            if (!part.trim()) return null;
            return (
              <div
                key={idx}
                className={`max-w-none text-stone-900 dark:text-stone-100 markdown-content ${readerThemeClass} ${fontClasses}`}
                dangerouslySetInnerHTML={{ __html: part }}
              />
            );
          });
        })()}
      </section>

      {/* 3. Meditation Question / Rest & Surrender Guide Card */}
      {day.meditationQuestion && (
        <section
          className={`rounded-2xl p-5 sm:p-6 border space-y-3 ${
            isExegesis
              ? "bg-purple-500/10 dark:bg-purple-950/30 border-purple-300/60 dark:border-purple-700/60"
              : isSolace
              ? "bg-sky-500/10 dark:bg-sky-950/30 border-sky-300/60 dark:border-sky-700/60"
              : isMission
              ? "bg-indigo-500/10 dark:bg-indigo-950/30 border-indigo-300/60 dark:border-indigo-700/60"
              : isEncore
              ? "bg-rose-500/10 dark:bg-rose-950/30 border-rose-300/60 dark:border-rose-700/60"
              : isFamily
              ? "bg-teal-500/10 dark:bg-teal-950/30 border-teal-300/60 dark:border-teal-700/60"
              : "bg-amber-500/10 dark:bg-amber-950/30 border-amber-300/60 dark:border-amber-700/60"
          }`}
        >
          <div className="flex items-center gap-2">
            {isSolace ? (
              <HeartHandshake className="w-5 h-5 shrink-0 text-sky-600 dark:text-sky-400" />
            ) : (
              <Sparkles
                className={`w-5 h-5 shrink-0 ${
                  isExegesis
                    ? "text-purple-600 dark:text-purple-400"
                    : isMission
                    ? "text-indigo-600 dark:text-indigo-400"
                    : isEncore
                    ? "text-rose-600 dark:text-rose-400"
                    : isFamily
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-amber-600 dark:text-amber-400"
                }`}
              />
            )}
            <h3 className="font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">
              {isSolace ? "安息交託引導" : "默想反思"}
            </h3>
          </div>
          <div
            className={`${meditationClasses} text-stone-800 dark:text-stone-100 markdown-content ${readerThemeClass}`}
            dangerouslySetInnerHTML={{
              __html: marked.parseInline(day.meditationQuestion.replace(/^[「"“]|["”」]$/g, "")) as string,
            }}
          />
        </section>
      )}

      {/* 4. Journal Reflection Box */}
      <JournalBox
        key={`${week.version}-${week.id}-${day.id}`}
        version={week.version}
        weekId={week.id}
        dayId={day.id}
        dayTitle={day.title}
        fontSize={fontSize}
      />

      {/* 5. Suggested Prayer Section */}
      <section
        className={`rounded-3xl p-6 sm:p-8 border space-y-4 ${
          isExegesis
            ? "bg-gradient-to-br from-purple-500/10 via-violet-500/5 to-purple-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-purple-300/60 dark:border-purple-800/60"
            : isSolace
            ? "bg-gradient-to-br from-sky-500/10 via-cyan-500/5 to-sky-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-sky-300/60 dark:border-sky-800/60"
            : isMission
            ? "bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-indigo-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-indigo-300/60 dark:border-indigo-800/60"
            : isEncore
            ? "bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-rose-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-rose-300/60 dark:border-rose-800/60"
            : isFamily
            ? "bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-teal-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-teal-300/60 dark:border-teal-800/60"
            : "bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-amber-100/20 dark:from-slate-900 dark:via-stone-900 dark:to-slate-950 border-amber-300/60 dark:border-amber-800/60"
        }`}
      >
        <div className="flex items-center gap-2">
          <HandHeart
            className={`w-5 h-5 shrink-0 ${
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
          <h3 className="font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">建議禱告</h3>
        </div>

        {day.prayerPsalm && (
          <div
            className={`rounded-2xl border transition-colors overflow-hidden ${
              isExegesis
                ? "bg-purple-50/70 dark:bg-purple-950/30 border-purple-200/80 dark:border-purple-800/60"
                : isSolace
                ? "bg-sky-50/70 dark:bg-sky-950/30 border-sky-200/80 dark:border-sky-800/60"
                : isMission
                ? "bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200/80 dark:border-indigo-800/60"
                : isEncore
                ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200/80 dark:border-rose-800/60"
                : isFamily
                ? "bg-teal-50/70 dark:bg-teal-950/30 border-teal-200/80 dark:border-teal-800/60"
                : "bg-amber-50/70 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/60"
            }`}
          >
            <button
              type="button"
              onClick={() => setShowPrayerPsalm((prev) => !prev)}
              aria-expanded={showPrayerPsalm}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer hover:bg-white/40 dark:hover:bg-white/5 transition"
            >
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <BookMarked
                  className={`w-4 h-4 shrink-0 ${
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
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    isExegesis
                      ? "bg-purple-200/80 dark:bg-purple-900/70 text-purple-900 dark:text-purple-200"
                      : isSolace
                      ? "bg-sky-200/80 dark:bg-sky-900/70 text-sky-900 dark:text-sky-200"
                      : isMission
                      ? "bg-indigo-200/80 dark:bg-indigo-900/70 text-indigo-900 dark:text-indigo-200"
                      : isEncore
                      ? "bg-rose-200/80 dark:bg-rose-900/70 text-rose-900 dark:text-rose-200"
                      : isFamily
                      ? "bg-teal-200/80 dark:bg-teal-900/70 text-teal-900 dark:text-teal-200"
                      : "bg-amber-200/80 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200"
                  }`}
                >
                  以詩篇學習禱告
                </span>
                <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                  {day.prayerPsalm.reference}
                </span>
                <span className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 truncate">
                  ・{day.prayerPsalm.theme}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-stone-500 dark:text-stone-400 transition-transform duration-200 ${
                  showPrayerPsalm ? "rotate-180" : ""
                }`}
              />
            </button>

            {showPrayerPsalm && (
              <div className="px-4 pb-4 pt-2 border-t border-stone-200/60 dark:border-stone-800/80 space-y-3 bg-white/50 dark:bg-stone-950/30">
                {day.prayerPsalm.text ? (
                  <blockquote className="font-serif text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">
                    {day.prayerPsalm.text}
                  </blockquote>
                ) : (
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    請翻開聖經閱讀 {day.prayerPsalm.reference}，讓詩人的話語成為你今日向神的呼求。
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-stone-500 dark:text-stone-400">
                  <span>先慢讀這段詩篇，再讓詩人的呼求引導你的心向神傾吐。</span>
                  {day.prayerPsalm.bibliaUrl && (
                    <a
                      href={day.prayerPsalm.bibliaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 font-semibold hover:underline ${
                        isExegesis
                          ? "text-purple-700 dark:text-purple-400"
                          : isSolace
                          ? "text-sky-700 dark:text-sky-400"
                          : isMission
                          ? "text-indigo-700 dark:text-indigo-400"
                          : isEncore
                          ? "text-rose-700 dark:text-rose-400"
                          : isFamily
                          ? "text-teal-700 dark:text-teal-400"
                          : "text-amber-700 dark:text-amber-400"
                      }`}
                    >
                      <span>閱讀整章</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <div className={`font-serif text-stone-800 dark:text-stone-200 ${prayerClasses} bg-white/60 dark:bg-stone-950/40 p-5 rounded-2xl border border-stone-200/60 dark:border-stone-800`}>
          {day.suggestedPrayer}
        </div>

        {/* Amen Celebration Button */}
        <PrayerAmenButton version={week.version} weekId={week.id} dayId={day.id} />
      </section>

      {/* 6. Extended Study */}
      {day.extendedStudy && day.extendedStudy.length > 0 && (
        <ExtendedStudySection items={day.extendedStudy} version={week.version} fontSize={fontSize} />
      )}

      {/* 7. Scholarly Foundations & Bibliography Link */}
      <BibliographyCard
        version={week.version}
        bookSlug={currentBiblio.slug}
        bookName={currentBiblio.bookName}
      />

      {/* Bottom Navigation: Prev / Next Day (supports cross-week navigation) */}
      <footer className="pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        {adjacentPrev ? (
          <Link
            href={`/devotional/${adjacentPrev.version}/${adjacentPrev.weekId}/${adjacentPrev.dayId}`}
            className="order-1 flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-3 min-h-[44px] rounded-xl border border-stone-200 dark:border-stone-800 hover:border-stone-400 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition text-xs sm:text-sm font-semibold group"
            title={adjacentPrev.isCrossWeek ? `跨週前往：${adjacentPrev.title}` : adjacentPrev.title}
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform shrink-0" />
            <span>上一日：{adjacentPrev.dayLabel}</span>
          </Link>
        ) : (
          <div className="order-1" />
        )}

        <div className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-3 pt-1 sm:pt-0 text-xs sm:text-sm font-semibold">
          <Link
            href="/"
            className={`inline-flex items-center min-h-[40px] px-2 hover:underline shrink-0 text-center ${
              isExegesis
                ? "text-purple-700 dark:text-purple-400"
                : isSolace
                ? "text-sky-700 dark:text-sky-400"
                : isMission
                ? "text-indigo-700 dark:text-indigo-400"
                : isEncore
                ? "text-rose-700 dark:text-rose-400"
                : isFamily
                ? "text-teal-700 dark:text-teal-400"
                : "text-amber-600 dark:text-amber-400"
            }`}
          >
            返回首頁
          </Link>
          <span className="text-stone-300 dark:text-stone-700">|</span>
          <Link
            href="/archive"
            className="inline-flex items-center min-h-[40px] px-2 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:underline shrink-0 text-center"
          >
            歷週存檔庫
          </Link>
        </div>

        {adjacentNext ? (
          <Link
            href={`/devotional/${adjacentNext.version}/${adjacentNext.weekId}/${adjacentNext.dayId}`}
            className={`order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-3 min-h-[44px] rounded-xl text-white transition text-xs sm:text-sm font-semibold group shadow-md ${
              isExegesis
                ? "bg-purple-700 hover:bg-purple-600 shadow-purple-700/20"
                : isSolace
                ? "bg-sky-700 hover:bg-sky-600 shadow-sky-700/20"
                : isMission
                ? "bg-indigo-700 hover:bg-indigo-600 shadow-indigo-700/20"
                : isEncore
                ? "bg-rose-700 hover:bg-rose-600 shadow-rose-700/20"
                : isFamily
                ? "bg-teal-700 hover:bg-teal-600 shadow-teal-700/20"
                : "bg-amber-600 hover:bg-amber-500 shadow-amber-600/20"
            }`}
            title={adjacentNext.isCrossWeek ? `跨週前往：${adjacentNext.title}` : adjacentNext.title}
          >
            <span>下一日：{adjacentNext.dayLabel}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>
        ) : (
          <Link
            href="/archive"
            className="order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-3 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition text-xs sm:text-sm font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>前往歷週存檔庫</span>
          </Link>
        )}
      </footer>

      {/* Floating Copy & Share Toolbar on Text Selection */}
      <TextSelectionToolbar
        versionLabel={versionLabel}
        scriptureRef={day.scriptureRef}
        dayTitle={day.title}
      />
    </article>
  );
}
