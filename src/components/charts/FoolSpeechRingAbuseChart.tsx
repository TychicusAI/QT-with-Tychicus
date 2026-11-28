import React from 'react';
import { ArrowDown } from 'lucide-react';

export const FoolSpeechRingAbuseChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-rose-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          同心圓環狀序幕與五重霸凌結構圖（哥林多後書 11:1-21）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          環狀包夾（A–B–A&apos;）與「精明人」甘心受虐的反諷揭露
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          五組共享詞彙緊鎖前後外圈，將免費事奉的真誠與威權霸凌的醜態對照顯明
        </p>
      </div>

      <div className="space-y-2.5">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-400/70 dark:border-purple-700/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              外圈 A｜11:1–4
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              愚妄（<span className="italic">aphrosynē</span>）＋ 一點 ＋ 容忍（<span className="italic">anechō</span>）＋ 條件句揭露假福音
            </span>
          </div>
        </div>

        <div className="flex justify-center text-purple-500 dark:text-purple-400">
          <ArrowDown className="w-4 h-4" />
        </div>

        <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border-2 border-amber-500/70 dark:border-amber-700/70 p-3.5 mx-2 sm:mx-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200">
              核心樞紐 B｜11:5–15
            </span>
            <span className="text-xs font-semibold text-stone-700 dark:text-stone-200">
              保羅免費降卑的真誇口 vs. 假使徒如撒但裝作光明天使
            </span>
          </div>
        </div>

        <div className="flex justify-center text-purple-500 dark:text-purple-400">
          <ArrowDown className="w-4 h-4" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
              外圈 A&apos;｜11:16–21a（五重條件句 ei tis 揭露霸凌）
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              非照主（<span className="italic">ou kata kyrion</span>），乃照肉體（<span className="italic">kata sarka</span>）
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 p-2 border border-rose-200/70 dark:border-rose-800/50">
              <p className="text-xs font-bold text-rose-800 dark:text-rose-200">1. 奴役</p>
              <p className="text-[11px] italic text-stone-600 dark:text-stone-400">katadouloi</p>
            </div>
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 p-2 border border-rose-200/70 dark:border-rose-800/50">
              <p className="text-xs font-bold text-rose-800 dark:text-rose-200">2. 吞吃</p>
              <p className="text-[11px] italic text-stone-600 dark:text-stone-400">katesthiei</p>
            </div>
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 p-2 border border-rose-200/70 dark:border-rose-800/50">
              <p className="text-xs font-bold text-rose-800 dark:text-rose-200">3. 擄掠</p>
              <p className="text-[11px] italic text-stone-600 dark:text-stone-400">lambanei</p>
            </div>
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 p-2 border border-rose-200/70 dark:border-rose-800/50">
              <p className="text-xs font-bold text-rose-800 dark:text-rose-200">4. 自高</p>
              <p className="text-[11px] italic text-stone-600 dark:text-stone-400">epairetai</p>
            </div>
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 p-2 border border-rose-200/70 dark:border-rose-800/50 col-span-2 sm:col-span-1">
              <p className="text-xs font-bold text-rose-800 dark:text-rose-200">5. 打臉</p>
              <p className="text-[11px] italic text-stone-600 dark:text-stone-400">derei</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoolSpeechRingAbuseChart;
