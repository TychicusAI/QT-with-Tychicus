import React from 'react';
import { Sparkles, Tent, ArrowDown } from 'lucide-react';

export const Cor2Ch12WeaknessPowerChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-amber-50/40 to-sky-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          全章暨全書神學樞紐圖（哥林多後書 12:9-10）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          夠用恩典的永恆神諭與基督能力的會幕覆庇
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          以現在完成式神諭鎖死恩典與能力，並藉舊約會幕榮光「覆庇」翻轉軟弱與剛強的十架公理
        </p>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 text-white p-4 text-center shadow-sm space-y-1">
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-purple-200">
          <Sparkles className="w-4 h-4" />
          <span>現在完成式永恆神諭（12:9a <span className="italic">eirēken moi</span>｜至今持續生效）</span>
        </div>
        <p className="text-sm sm:text-base font-bold">
          「我的恩典（<span className="italic">charis</span>）夠你用的，因為（<span className="italic">gar</span>）我的能力（<span className="italic">dynamis</span>）是在人的軟弱上顯得完全（<span className="italic">teleitai</span>）。」
        </p>
      </div>

      <div className="flex justify-center text-purple-600 dark:text-purple-400">
        <ArrowDown className="w-5 h-5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-amber-500/70 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Tent className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              孤立詞「覆庇」（12:9b <span className="italic">episkēnoō</span>）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            如曠野會幕榮光（<span className="italic">Shekinah</span>）支搭帳棚覆蓋
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            呼應出 40:34-38 與約 1:14；句尾末位聚光亮出「基督的能力」，覆蓋於使徒破碎的地上帳棚之上
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-sky-500/70 dark:border-sky-700/70 p-4 space-y-2">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200">
            五重苦難清單與時間副詞（12:10 <span className="italic">hotan... tote</span>）
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            為基督的緣故：軟弱、凌辱、急難、逼迫、困苦
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            刻意選用「每當」（<span className="italic">hotan</span>）而非條件詞「如果」，徹底駁斥自找苦吃的禁慾主義，錨定 13:4 十架復活公理
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cor2Ch12WeaknessPowerChart;
