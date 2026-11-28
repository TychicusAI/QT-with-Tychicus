import React from 'react';
import { ArrowLeftRight } from 'lucide-react';

export const FreeGospelPatronageChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-amber-950/30 rounded-2xl border border-amber-200/80 dark:border-amber-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/50 rounded-full">
          第一世紀贊助制度與白白福音對決圖（哥林多後書 11:7-11）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          哥林多「恩主—門客」體制 vs. 十架白白恩典的經濟反轉
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          拒絕收費絕非不愛哥林多，而是捍衛福音獨立性與效法基督虛己降卑
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-4 space-y-2">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
            世俗規則｜恩主贊助與詭辯收費
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            金錢換取話語權與社會尊榮
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            富豪資助演說家建立主從依附，免費講道被視為廉價低劣，拒絕資助被曲解為拒絕友誼與不愛教會（11:11）
          </p>
        </div>

        <div className="flex items-center justify-center text-amber-600 dark:text-amber-400 py-1">
          <ArrowLeftRight className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-emerald-500/70 dark:border-emerald-700/70 p-4 space-y-2">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
            十架邏輯｜白白傳道與平權夥伴
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            自居卑微（<span className="italic">tapeinōn</span>）叫你們高升
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            以織帳棚與馬其頓弟兄的平權宣教補足（<span className="italic">prosanaplēroō</span>）白白（<span className="italic">dōrean</span>）服事，拒絕被金主收買
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-amber-100/60 dark:bg-amber-950/40 border border-amber-300/70 dark:border-amber-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
          焦點前置反諷（11:8）：「別的教會，我搶奪了（<span className="italic">esylēsa</span>）」領取軍餉（<span className="italic">opsōnion</span>）➔ 為了服事「你們」
        </p>
      </div>
    </div>
  );
};

export default FreeGospelPatronageChart;
