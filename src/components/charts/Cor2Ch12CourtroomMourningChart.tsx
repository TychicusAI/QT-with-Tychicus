import React from 'react';
import { Scale, AlertTriangle, HeartCrack } from 'lucide-react';

export const Cor2Ch12CourtroomMourningChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-slate-50 via-stone-50 to-purple-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          神前造就翻轉與牧者哀慟結構圖（哥林多後書 12:19-21）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          掀翻人間法庭審判席，以淚眼對付雙重教會破口
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          遠距鉤連 2:17「在神面前、在基督裡說話」，將一切嚴厲警戒收束於「為造就你們」的牧者哀慟
        </p>
      </div>

      <div className="rounded-xl bg-purple-100/70 dark:bg-purple-950/50 border border-purple-300/70 dark:border-purple-800/50 p-3.5 flex items-start gap-2.5">
        <Scale className="w-5 h-5 text-purple-700 dark:text-purple-300 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
          <span className="font-bold text-purple-900 dark:text-purple-200">12:19 法庭視角翻轉：</span>
          非向哥林多人分訴（<span className="italic">apologoumetha</span>），乃在神面前、在基督裡說話（遙呼 2:17）——「親愛的弟兄啊，一切都是為造就你們（<span className="italic">oikodomē</span>）！」
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-amber-500/70 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              12:20｜八重無連詞關係罪惡清單
            </span>
          </div>
          <p className="text-xs font-bold text-stone-800 dark:text-stone-100">
            紛爭、嫉妒、惱怒、結黨、毀謗、讒言、狂傲（孤立詞）、混亂
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            前四項順序同加 5:20，後六項皆採複數刻畫蔓延失控；<span className="italic">mē pōs</span> 仍刻意留出悔改轉回的餘地
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-rose-500/70 dark:border-rose-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <HeartCrack className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
              12:21｜三重情慾之罪與牧者哀慟
            </span>
          </div>
          <p className="text-xs font-bold text-stone-800 dark:text-stone-100">
            從前犯罪至今不悔改：污穢、姦淫、邪蕩（同加 5:19）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            真牧者非幸災樂禍，乃懼怕在神前降卑蒙羞（<span className="italic">tapeinōsē</span>），並如為死人舉哀般放聲「哀慟」（<span className="italic">penthēsō</span>，呼應路 19:41）
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cor2Ch12CourtroomMourningChart;
