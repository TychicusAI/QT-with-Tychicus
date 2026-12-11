import React from 'react';
import { ArrowDownUp, BookCheck, ShieldAlert } from 'lucide-react';

export const Luke2HeavenlyHostPeaceChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-emerald-50/40 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          上下空間對仗與抄本鑑別對照圖（路加福音 2:13-14）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          「羅馬和平」的虛偽 vs. 神主權恩寵所賜真平安（<span className="italic">eudokias</span>）
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          軍事「天兵」（<span className="italic">stratia</span>）不為審判降臨，乃如宇宙合唱團宣告天地復和的恩典凱歌
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200">
              後期主格異文 & 帝國假和平
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            <span className="italic">eudokia</span>（「人間善意」）與 <span className="italic">Pax Romana</span>
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            後期抄本漏抄詞尾 -s 導致「人懷善意換取平安」之道德主義誤讀；羅馬和平則建立在刀劍鎮壓、重稅與奴役之上
          </p>
        </div>

        <div className="flex items-center justify-center text-purple-600 dark:text-purple-400 py-1">
          <ArrowDownUp className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-700/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <BookCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              古抄本原貌｜屬格 <span className="italic">eudokias</span>
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            在地上平安歸與「祂所喜悅的人」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            獲最早優良抄本與死海古卷「神恩典喜悅之子」印證：平安（<span className="italic">eirēnē</span> / <span className="italic">Shalom</span>）完全源於神的主權恩寵與基督十架復和
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          垂直宇宙對仗：至高之處（<span className="italic">en hypsistois</span>）榮耀歸神 ⇄ 地上（<span className="italic">epi gēs</span>）真平安臨到蒙恩之人
        </p>
      </div>
    </div>
  );
};

export default Luke2HeavenlyHostPeaceChart;
