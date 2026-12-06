import React from 'react';
import { Shield, Flame, ArrowRight } from 'lucide-react';

export const Cor2Ch12ThornGethsemaneChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-rose-50 via-stone-50 to-purple-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-rose-950/30 rounded-2xl border border-rose-200/80 dark:border-rose-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-rose-800 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-900/50 rounded-full">
          神權雙重包夾與客西馬尼互文圖（哥林多後書 12:7-8）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          肉體之刺的神聖主權與三次懇求的順服轉折
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          雙重目的子句「免得我過於自高」牢牢框鎖撒但的拳頭，並與客西馬尼園三次求挪苦杯遙相呼應
        </p>
      </div>

      <div className="rounded-xl bg-purple-100/70 dark:bg-purple-950/50 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs font-bold text-purple-900 dark:text-purple-200">
          前鎖（12:7a）：免得我因所得的啟示甚大，就過於自高（<span className="italic">hina mē hyperairōmai</span>）
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-amber-500/70 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              終極主權｜神聖被動「被賜予」（<span className="italic">edothē</span>）
            </span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            上帝以慈愛主權駕馭這根孤立詞「刺」（<span className="italic">skolops</span>，七十士譯本民 33:55），將痛苦轉化為保守謙卑的手術刀
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
              次因惡意｜撒但差役持續拳打（<span className="italic">kolaphizē</span>）
            </span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            現在持續體貌刻畫反覆擊打臉面的貼身劇痛與羞辱（參可 14:65）；惡者意圖摧毀，神的意思原是好的（創 50:20）
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/70 dark:bg-purple-950/50 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs font-bold text-purple-900 dark:text-purple-200">
          後鎖（12:7c）：免得我過於自高（<span className="italic">hina mē hyperairōmai</span>）——雙重語法鎖鏈收束
        </p>
      </div>

      <div className="rounded-xl bg-stone-100/80 dark:bg-stone-800/70 border border-stone-300/70 dark:border-stone-700 p-3.5 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200 font-medium">
        <span>保羅三次求主挪刺（12:8 <span className="italic">tris</span>）</span>
        <ArrowRight className="w-4 h-4 text-rose-500 shrink-0 hidden sm:block" />
        <span>主耶穌客西馬尼三次求挪苦杯（可 14:35-41）</span>
        <ArrowRight className="w-4 h-4 text-rose-500 shrink-0 hidden sm:block" />
        <span className="font-bold text-purple-700 dark:text-purple-300">領受「不」後進入完全順服</span>
      </div>
    </div>
  );
};

export default Cor2Ch12ThornGethsemaneChart;
