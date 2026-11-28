import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export const AngelOfLightMasqueradeChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-slate-50 via-stone-50 to-rose-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-rose-950/30 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-rose-800 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-900/50 rounded-full">
          從大推小揭面邏輯圖（哥林多後書 11:12-15）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          三度變裝偽裝（<span className="italic">metaschēmatizomai</span>）與終末行為審判
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          以持續免費事奉斷絕藉口，直指假使徒背後與撒但同源的欺騙本質
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-amber-500/70 dark:border-amber-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
            11:13｜偽裝的使者（<span className="italic">gar</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            宣稱：基督使徒 vs. 實質：假使徒
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            孤立詞「假使徒」（<span className="italic">pseudapostoloi</span>）與「詭詐工人」（<span className="italic">ergatai dolioi</span>）僅變換外在形貌
          </p>
        </div>

        <div className="flex items-center justify-center text-rose-500 dark:text-rose-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
            11:14｜黑暗主子原型（<span className="italic">gar</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            撒但裝作光明的天使（<span className="italic">angelon phōtos</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            現在式顯明慣常且當下正在上演的變裝伎倆，以炫目光環掩蓋黑暗本質
          </p>
        </div>

        <div className="flex items-center justify-center text-rose-500 dark:text-rose-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-slate-600/70 dark:border-slate-500/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
            11:15｜從大推小定罪（<span className="italic">oun</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            冒充仁義差役 ➔ 結局照行為受報
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            盜用 3:9 新約「稱義職事」名號，終局（<span className="italic">telos</span>）必在基督審判台前徹底拆穿
          </p>
        </div>
      </div>
    </div>
  );
};

export default AngelOfLightMasqueradeChart;
