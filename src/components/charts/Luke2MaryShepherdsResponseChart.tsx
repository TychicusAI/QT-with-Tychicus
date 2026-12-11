import React from 'react';
import { BookHeart, Footprints, HelpCircle } from 'lucide-react';

export const Luke2MaryShepherdsResponseChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-teal-50/40 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          三重回應光譜與動詞體貌對照圖（路加福音 2:18-20）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          眾人的短暫詫異、馬利亞的持續拼湊、牧羊人的歸途頌讚
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          轉折詞 <span className="italic">de</span> 切開表面驚奇與深沉門徒信靠，天軍頌歌在牧羊人的日常歸途中永恆延續
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-stone-500 dark:text-stone-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              眾人（2:18）｜不定過去時
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            一次性表層「詫異」（<span className="italic">ethaumasan</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            聽見奇聞心生驚嘆，卻未見進一步尋訪行動；在路加筆下，單純驚奇不等同於得救的信心（參路 4:22）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <BookHeart className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              馬利亞（2:19）｜未完成時 + 現在分詞
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            持續珍藏（<span className="italic">synetērei</span>）反覆拼湊（<span className="italic">symballousa</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            呼應創 37:11 與但 7:28，走上「信心尋求理解」的漫長道路，成為路 8:15 持守真道的好土門徒典範
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-teal-500/70 dark:border-teal-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Footprints className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-200">
              牧羊人（2:20）｜現在分詞動態敬拜
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            歸回原處，歸榮耀與神、讚美祂
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            「聽見」先於「看見」，領受「外在賦予的喜樂」（<span className="italic">gaudium extra eos</span>），將 2:13-14 天軍頌歌延續入平凡夜班
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          首尾包夾閉環（2:8 ⇄ 2:20）：黑夜野地守更 ➔ 天庭大喜宣告 ➔ 歸回日常崗位唱響永恆頌讚
        </p>
      </div>
    </div>
  );
};

export default Luke2MaryShepherdsResponseChart;
