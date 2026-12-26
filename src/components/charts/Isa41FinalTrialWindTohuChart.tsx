import React from 'react';
import { ArrowDown, Gavel, Megaphone, Wind } from 'lucide-react';

export const Isa41FinalTrialWindTohuChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          第二次偶像法庭與終審定讞圖（以賽亞書 41:21-29）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          雅各之君預言古列並差報好信息者 vs. 偶像歸於「風與空虛」
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          以雙重「看哪」定讞偶像破產，遙扣創世記 1:2「空虛混沌」完成全章創世對仗
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-indigo-300 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Gavel className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              神性測試（41:21-24）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            孤立詞「確據」與兩極挑戰
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            呈上 <span className="italic">ʿăṣumôt</span> 鐵證：詮釋古今或降福降禍；假神沉默，首度宣判屬乎虛無可憎
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              真神鐵證（41:25-27）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            北方興起古列・賜報好信息者
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            三重否定揭穿假神無聲；斷奏驚呼 <span className="italic">hinnēh hinnām</span>，賜下「報好信息的」（<span className="italic">mĕbaśśēr</span>）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Wind className="w-4 h-4 text-stone-600 dark:text-stone-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              終審定讞（41:28-29）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            無謀士作答・全屬風與空虛
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            假神皆為風（<span className="italic">rûaḥ</span>）與空虛混沌（<span className="italic">tōhû</span>，回扣創 1:2），對比 41:20 真神創造（<span className="italic">bārāʾ</span>）
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          全章對仗：耶和華之手帶來「創造」（<span className="italic">bārāʾ</span>），人造偶像只把靈魂拖回「混沌」（<span className="italic">tōhû</span>）
        </p>
      </div>
    </div>
  );
};

export default Isa41FinalTrialWindTohuChart;
