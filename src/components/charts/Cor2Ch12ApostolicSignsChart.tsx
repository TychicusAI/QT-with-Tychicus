import React from 'react';
import { Anchor, Scale, Sparkles } from 'lucide-react';

export const Cor2Ch12ApostolicSignsChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-indigo-50 via-stone-50 to-purple-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-indigo-950/30 rounded-2xl border border-indigo-200/80 dark:border-indigo-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-indigo-800 dark:text-indigo-300 bg-indigo-100/80 dark:bg-indigo-900/50 rounded-full">
          愚妄終曲與真使徒憑據結構圖（哥林多後書 12:11-13）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          以「百般的忍耐」為框架的新出埃及記號與反諷收束
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          結束 11:1-12:13 愚妄演說，透過三重遞進確立真使徒的公共認證並順勢銜接 12:14 父愛轉折
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              12:11｜道德追責與歸零
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            焦點前置：「是你們強逼我的」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            自知「算不了什麼」（<span className="italic">ouden eimi</span>），卻絕不在「超級使徒」（<span className="italic">hyperlian apostoloi</span>）以下
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-indigo-500/70 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Anchor className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              12:12｜十架框架與神聖被動
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            首置「百般的忍耐」（<span className="italic">en pasē hypomonē</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            在受苦忍耐中由神做成「神蹟、奇事、異能」（出 7:3；徒 2:22 新出埃及記號），嚴防脫離品格的假奇觀（帖後 2:9）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-amber-400/70 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              12:13｜辛辣反諷與轉折鉤子
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            「這不公之處，求你們饒恕我吧！」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            以「不累著你們」（<span className="italic">katanarkaō</span>）反諷希羅贊助文化，並無縫銜接 12:14 第三次造訪的為父深情
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cor2Ch12ApostolicSignsChart;
