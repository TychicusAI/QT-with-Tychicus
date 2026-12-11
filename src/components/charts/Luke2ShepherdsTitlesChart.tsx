import React from 'react';
import { ArrowDownUp, Sparkles, Star } from 'lucide-react';

export const Luke2ShepherdsTitlesChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-sky-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          空間顛覆與高基督論修辭矛盾圖（路加福音 2:8-12）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          至高三連頭銜「救主—基督—主」vs. 卑微記號「包布臥馬槽」
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          主的榮光越過聖殿降臨野地，以「大喜樂」翻轉「大懼怕」，並藉平民馬槽向底層敞開大門
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-indigo-400/70 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              天庭至高宣告（2:10-11）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            今天（<span className="italic">sēmeron</span>）為你們（<span className="italic">hymin</span>）生了救主、基督—主
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            <span className="italic">sōtēr</span> 正面挑戰亞古士督「世界救主」碑文；新約唯一同位語 <span className="italic">Christos Kyrios</span> 宣告大衛受膏君王本身即耶和華主
          </p>
        </div>

        <div className="flex items-center justify-center text-purple-600 dark:text-purple-400 py-1">
          <ArrowDownUp className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/70 dark:border-purple-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              顛覆性實物記號（2:12）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            一個嬰孩，包著布，臥在馬槽裡
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            修辭矛盾語（Oxymoron）：非豪宅冠冕，而是平民餵食槽；既解除底層牧羊人的心理防衛，也伏筆生於馬槽、死於強盜之間的十架道路
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          情感與空間雙重翻轉：聖殿軸心 → 黑夜野地（2:9）｜極大懼怕（<span className="italic">phobon megan</span>）→ 極大喜樂（<span className="italic">charan megalēn</span>）
        </p>
      </div>
    </div>
  );
};

export default Luke2ShepherdsTitlesChart;
