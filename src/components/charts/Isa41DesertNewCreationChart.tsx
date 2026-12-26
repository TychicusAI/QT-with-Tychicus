import React from 'react';
import { ArrowDown, Droplets, Trees, Eye } from 'lucide-react';

export const Isa41DesertNewCreationChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-emerald-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-emerald-950/20 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          曠野新創造與宣教認知目的圖（以賽亞書 41:17-20）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          四重活水 × 七種常青佳樹 ➔ 四重認知動詞指向「創造」
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          從困苦尋水者的絕境出發，展開新出埃及與新伊甸園的普世見證藍圖
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-sky-300 dark:border-sky-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200">
              四重活水（41:18）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            顛覆水文的新出埃及
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            淨光高處開江河・山谷中開泉源・沙漠變水池・乾地變湧泉（回應 41:17 持續尋水之困苦人）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-emerald-300 dark:border-emerald-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Trees className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
              七種佳樹（41:19）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            圓滿供應的新伊甸園
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            曠野四樹（香柏、皂莢、番石榴、野橄欖）＋沙漠三樹（松樹、杉樹、黃楊樹）＝圓滿之數「七」
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              宣教目的（41:20）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            四重認知動詞指向 <span className="italic">bārāʾ</span>
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            目的連詞 <span className="italic">lĕmaʿan</span>：看見 ➔ 知道 ➔ 思想 ➔ 明白，確認唯獨耶和華之手「創造」
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          新約成全：主耶穌在十架承受乾渴（約 19:28），向萬民敞開聖靈活水江河（約 7:37-39）與生命樹（啟 22:1-2）
        </p>
      </div>
    </div>
  );
};

export default Isa41DesertNewCreationChart;
