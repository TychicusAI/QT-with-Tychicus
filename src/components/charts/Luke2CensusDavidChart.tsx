import React from 'react';
import { ArrowDown, Crown, MapPin, ScrollText } from 'lucide-react';

export const Luke2CensusDavidChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          空間變焦與政治神學反諷圖（路加福音 2:1-5）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          從羅馬帝國全天下層層縮放至大衛之城伯利恆
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          表面由該撒亞古士督的戶籍詔書推動，暗流卻是至高上帝精準成全彌迦書 5:2 與大衛之約
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              第一層｜羅馬全天下（2:1-2）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            該撒亞古士督頒布「旨意」（<span className="italic">dogma</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            涵蓋羅馬「天下」（<span className="italic">oikoumenē</span>），四度出現「報名上冊」（<span className="italic">apographō</span>）課稅詞族，居里扭巡撫作歷史座標
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-indigo-300 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              第二層｜百里上行遷徙（2:3-4a）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            從加利利拿撒勒「上去」（<span className="italic">anebē</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            眾人持續歸城（未完成時 <span className="italic">eporeuonto</span>）；約瑟偕同身孕已重的聘妻馬利亞，跋涉約 110 公里南下猶大山地
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <ScrollText className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              第三層｜大衛之城焦點（2:4b-5）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            伯利恆：大衛一族一家之根源
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            打破舊約專指耶路撒冷的慣例，兩度稱伯利恆為「大衛的城」，精準應驗彌迦書 5:2 與以賽亞書 11:1 之約
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          神學反諷軸心：外邦帝王以為一紙公文掌控天下，實則渾然不覺地成為至高上帝成全大衛之約的器皿
        </p>
      </div>
    </div>
  );
};

export default Luke2CensusDavidChart;
