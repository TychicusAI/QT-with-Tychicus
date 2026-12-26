import React from 'react';
import { ArrowDown, Sparkles, Mountain, Shield } from 'lucide-react';

export const Isa41WormThreshingSledgeChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          雙重反轉與至親救贖主神學圖（以賽亞書 41:14-16）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          從陰性單數「蟲雅各」到壓碎大山的打糧新器具
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          全書首現「至近親屬救贖主」與「以色列的聖者」複合稱號，引爆極致軟弱中的國度翻轉
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-stone-600 dark:text-stone-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              軟弱實況（41:14a）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            蟲雅各（<span className="italic">tôlaʿat</span>）與微少凡人
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            動詞轉為陰性單數（<span className="italic">tîrĕʾî</span>），寫實描繪無力自衛之處境（正典互參詩 22:6 基督十架）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              翻轉樞紐（41:14b）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            至親救贖主 ＝ 以色列的聖者
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            全書首現 <span className="italic">gōʾēl</span>（利 25 至近親屬贖回法）與超然聖潔的 <span className="italic">qĕdôš yiśrāʾēl</span> 完美交會
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-amber-300 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Mountain className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              雙重反轉（41:15-16）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            雙刃打糧新器具壓碎大山
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            化軟弱為 <span className="italic">môrag</span> 利器碾碎強權山嶺如糠秕，旋風颳散後單單以耶和華為喜樂誇耀
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          神學歸宿：移山之力不在木板而在駕馭它的農夫——誇口的當指著以色列的聖者誇口（林前 1:31）
        </p>
      </div>
    </div>
  );
};

export default Isa41WormThreshingSledgeChart;
