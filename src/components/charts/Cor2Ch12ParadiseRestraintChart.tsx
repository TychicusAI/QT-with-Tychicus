import React from 'react';
import { ArrowDownUp, Eye, ShieldCheck } from 'lucide-react';

export const Cor2Ch12ParadiseRestraintChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          第三人稱疏離變焦與見證防線圖（哥林多後書 12:1-6）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          私密樂園異象的克制 vs. 公開可驗的十架生命
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          保羅將十四年前的升天啟示剝離為「這人」，築起拒絕以神祕光環抬高身價的神學防火牆
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-indigo-400/70 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              第三人稱疏離｜「一個在基督裡的人」（12:2-5a）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            十四年前被提至第三層天／樂園（<span className="italic">harpazō</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            聽見「不可言說之言」（<span className="italic">arrēta rhēmata</span>）；雙重留白「只有神知道」，整整沉默十四年，絕不作為事奉名片
          </p>
        </div>

        <div className="flex items-center justify-center text-purple-600 dark:text-purple-400 py-1">
          <ArrowDownUp className="w-5 h-5" />
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/70 dark:border-purple-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              第一人稱認領｜「唯獨誇我的軟弱」（12:5b-6）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            主動節制禁止不說（<span className="italic">pheidomai</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            防線：唯恐有人高看過於在他身上「所看見的」（受苦品格）與「所聽見的」（純正十架真道）
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          一降一升反諷對位：11:32-33 城牆筐子縋下逃生 → 12:2-4 被提第三層天 → 12:5b 歸回軟弱的公共見證
        </p>
      </div>
    </div>
  );
};

export default Cor2Ch12ParadiseRestraintChart;
