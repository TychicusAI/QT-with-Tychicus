import React from 'react';
import { ArrowLeftRight, Home, Layers } from 'lucide-react';

export const Luke2KatalymaMangerChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-amber-50/40 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          語意域辨析與第一世紀農舍現場圖（路加福音 2:6-7）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          「客房」（<span className="italic">katalyma</span>）非商業旅店，馬槽預示十架裹布弧線
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          對比路加精準的空間用字，還原頭生子降生於平民起居室並遙指石墓細麻布的救贖伏筆
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-stone-500 dark:text-stone-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              商業旅店｜<span className="italic">pandocheion</span>（路 10:34）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            收費營業之客棧與客棧老闆
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            路加在好撒馬利亞人比喻中使用此專門詞彙指涉商業客店；2:7 並未使用此詞，後世「冷酷老闆逐客」屬無根據戲劇腦補
          </p>
        </div>

        <div className="flex items-center justify-center text-purple-600 dark:text-purple-400 py-1">
          <ArrowLeftRight className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/70 dark:border-purple-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Home className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              民宅客房｜<span className="italic">katalyma</span>（路 2:7; 22:11）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            平民農舍附設客房已滿 → 移入底層起居室
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            親友接待於起居室，頭生子（<span className="italic">prōtotokos</span>）以布條包裹（<span className="italic">esparganōsen</span>），安放於起居室旁的牲畜餵食槽（<span className="italic">phatnē</span>，迴響賽 1:3）
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          全書遠距救贖伏筆：2:7 客房無處、包布臥馬槽 → 22:11 客房擘餅立約 → 23:53 細麻布裹屍安放石墓
        </p>
      </div>
    </div>
  );
};

export default Luke2KatalymaMangerChart;
