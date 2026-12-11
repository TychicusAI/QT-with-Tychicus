import React from 'react';
import { ArrowRight, Compass, Megaphone, MessageSquare } from 'lucide-react';

export const Luke2RhemaWitnessesChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          啟示交棒與見證擴散流程圖（路加福音 2:15-18）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          「話事合一」（<span className="italic">rhēma</span>）驅動邊緣牧羊人成為初代見證人
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          從天庭退場的語序碰撞出發，牧羊人急忙印證並傳開喜訊，對照眾人一次性的表層「詫異」
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-indigo-300 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              1. 天地交棒（2:15）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            未完成時熱議 + 決斷助詞 <span className="italic">dē</span>
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            語序讓「天使」與「牧羊人」緊密相撞；他們認出天使所傳即「主所指示的話與事」（<span className="italic">rhēma</span>）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              2. 急忙尋見（2:16）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            呼應馬利亞（1:39）且「馬利亞先於約瑟」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            <span className="italic">speusantes</span>（急忙）與 <span className="italic">aneuron</span>（刻意覓得）；異常詞序凸顯馬利亞地位，親眼印證馬槽記號
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-amber-300 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              3. 初代見證 vs. 詫異（2:17-18）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            傳開（<span className="italic">egnōrisan</span>）對照眾人詫異
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            無法庭作證資格的牧羊人受權成為首批傳福音者；眾人僅停留在不定過去時表層驚奇（<span className="italic">ethaumasan</span>）
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 flex items-center justify-center gap-2 text-center">
        <ArrowRight className="w-4 h-4 text-purple-700 dark:text-purple-300 shrink-0 hidden sm:inline" />
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          敘事留白詰問：聽見「主所指示的話與事」後，我們是止步於短暫詫異，還是急忙尋見並傳開？
        </p>
      </div>
    </div>
  );
};

export default Luke2RhemaWitnessesChart;
