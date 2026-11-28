import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export const GodlyJealousyEveChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-indigo-50 via-stone-50 to-rose-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-indigo-950/30 rounded-2xl border border-indigo-200/80 dark:border-indigo-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-indigo-800 dark:text-indigo-300 bg-indigo-100/80 dark:bg-indigo-900/50 rounded-full">
          盟約守護與古蛇危機結構圖（哥林多後書 11:1-6）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          雙重因果鎖扣：神聖妒忌對決伊甸詭詐與三重「另一個」
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          從屬靈父親的婚約守望，揭穿抽離十字架的「超級使徒」話術
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-indigo-500/70 dark:border-indigo-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
            11:2｜雙重因果與終末目標
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            神聖妒忌（<span className="italic">theou zēlos</span>）➔ 許配獻呈（<span className="italic">parastēsai</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            以猶太訂婚期父親守護貞潔為喻，在信主至基督再來之間護衛教會純一忠誠
          </p>
        </div>

        <div className="flex items-center justify-center text-indigo-500 dark:text-indigo-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
            11:3–4｜古蛇詭詐與三重偷換
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            敗壞心思（<span className="italic">noēmata</span>）與另一個耶穌／靈／福音
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            呼應創世記 3:13 徹底欺騙（<span className="italic">exēpatēsen</span>），反諷教會竟「容忍得極好」（<span className="italic">kalōs</span>）
          </p>
        </div>

        <div className="flex items-center justify-center text-indigo-500 dark:text-indigo-400">
          <ArrowRight className="hidden lg:block w-5 h-5" />
          <ArrowDown className="lg:hidden w-5 h-5" />
        </div>

        <div className="flex-1 rounded-xl bg-white dark:bg-stone-900/80 border-2 border-emerald-500/70 dark:border-emerald-700/70 p-3.5 space-y-1.5">
          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
            11:5–6｜低調反諷與真知識
          </span>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            不亞於「超級使徒」（<span className="italic">hyperlian apostoloi</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            修辭雖為門外漢（<span className="italic">idiōtēs</span>），救恩真知識（<span className="italic">gnōsis</span>）早已在凡事上完全顯明
          </p>
        </div>
      </div>
    </div>
  );
};

export default GodlyJealousyEveChart;
