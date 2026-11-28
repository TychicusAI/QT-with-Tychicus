import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export const PeristasisHardshipClimaxChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-orange-50 via-stone-50 to-rose-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-orange-950/30 rounded-2xl border border-orange-200/80 dark:border-orange-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-orange-800 dark:text-orange-300 bg-orange-100/80 dark:bg-orange-900/50 rounded-full">
          使徒受苦清單階梯結構圖（哥林多後書 11:22-29）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          從猶太血統平手到基督僕人的受苦勳章與牧者焚心高峰
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          人稱收束為赤裸單數「我」（<span className="italic">egō</span>），以十架傷痕徹底改寫僕人履歷
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-stone-400/70 dark:border-stone-600/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
            11:22｜血統平手（<span className="italic">kagō</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            希伯來人／以色列人／亞伯拉罕後裔
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            三個對稱短句「我也是」輕描淡寫打平對手引以為傲的猶太純正身分
          </p>
        </div>

        <div className="flex items-center justify-center text-orange-500 dark:text-orange-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-orange-500/70 dark:border-orange-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-900/60 text-orange-800 dark:text-orange-200">
            11:23–27｜基督僕人（<span className="italic">hyper egō</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            四重受苦清單（<span className="italic">Peristasis</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            五次四十減一鞭打、三次棍打、一次石打、三次船壞、八重危險（<span className="italic">kindynois</span>）與飢寒失眠
          </p>
        </div>

        <div className="flex items-center justify-center text-orange-500 dark:text-orange-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
            11:28–29｜情感最高峰
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            為眾教會掛心（<span className="italic">merimna</span>）與焚燒
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            超越肉身刑罰的每日壓力（<span className="italic">epistasis</span>）：與軟弱者同弱、為跌倒者內裡焚燒（<span className="italic">pyroomai</span>）
          </p>
        </div>
      </div>
    </div>
  );
};

export default PeristasisHardshipClimaxChart;
