import React from 'react';
import { ArrowDown, Users, ShieldCheck, HeartHandshake } from 'lucide-react';

export const Isa41ChosenServantPromiseChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          救恩神諭語法與盟約結構圖（以賽亞書 41:8-10）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          從「惟你」四重立約身分到三重完成式同在應許
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          先確立不可撤回的恩典身分，再以雙重因果連詞托出已然定案的公義右手扶持
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-indigo-300 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              四重身分（41:8）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            「惟你」（<span className="italic">wĕʾattâ</span>）聚焦選民
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            以色列（我的僕人）➔ 雅各（我所揀選）➔ 我朋友（<span className="italic">ʾōhăbî</span>）亞伯拉罕的後裔
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-amber-300 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              歷史記憶（41:9）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            從地極緊握・永不棄絕
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            「領來」（<span className="italic">heḥĕzaqtîkā</span>）字面為「緊緊握住」，立誓「揀選你，並不棄絕（<span className="italic">māʾas</span>）你」
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              三重完成式（41:10）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            雙重 <span className="italic">kî</span> 因果托住三項保證
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            因「與你就是我」與「我是你的神」➔ 已然定案：必堅固、必幫助、必用公義右手（<span className="italic">bîmîn ṣidqî</span>）扶持
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          新約成全：主耶穌稱門徒為「朋友」（約 15:15）並重申「常與你們同在」（太 28:20）
        </p>
      </div>
    </div>
  );
};

export default Isa41ChosenServantPromiseChart;
