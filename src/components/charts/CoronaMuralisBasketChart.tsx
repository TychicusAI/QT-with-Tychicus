import React from 'react';
import { ArrowLeftRight } from 'lucide-react';

export const CoronaMuralisBasketChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-sky-50 via-stone-50 to-amber-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-sky-950/30 rounded-2xl border border-sky-200/80 dark:border-sky-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-sky-800 dark:text-sky-300 bg-sky-100/80 dark:bg-sky-900/50 rounded-full">
          反英雄榮耀顛覆結構圖（哥林多後書 11:30-33）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          羅馬「城牆冠冕」vs. 基督「軟弱冠冕」的終極反諷
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          以全章樞紐「只誇軟弱」與莊嚴起誓，把大馬色筐子逃生立為十架僕人的顛覆勳章
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-amber-500/70 dark:border-amber-700/70 p-4 space-y-2">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
            羅馬英雄主義｜城牆冠冕（<span className="italic">corona muralis</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            起誓見證：攻城時第一個「爬上」敵牆
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            哥林多羅馬殖民地極為熟悉的最高軍功獎章，須於神明前莊嚴起誓申領，象徵軍事征服與榮耀自誇
          </p>
        </div>

        <div className="flex items-center justify-center text-sky-600 dark:text-sky-400 py-1">
          <ArrowLeftRight className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-sky-500/70 dark:border-sky-700/70 p-4 space-y-2">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200">
            十架使徒｜基督冠冕（<span className="italic">corona Christi</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            起誓見證：圍城時第一個用筐子「縋下」城牆
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            亞哩達王提督持續把守（<span className="italic">ephrourei</span>），保羅卻在編織大籃（<span className="italic">sarganē</span>）中從窄窗縋下逃脫，預示 12:9 軟弱中顯完全大能
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-sky-100/60 dark:bg-sky-950/40 border border-sky-300/70 dark:border-sky-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-sky-900 dark:text-sky-200">
          全章神學樞紐（11:30 焦點前置）：「關乎我軟弱的事（<span className="italic">ta tēs astheneias mou</span>），我要誇口！」
        </p>
      </div>
    </div>
  );
};

export default CoronaMuralisBasketChart;
