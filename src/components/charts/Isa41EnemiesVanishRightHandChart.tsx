import React from 'react';
import { ArrowDown, Swords, Ban, HandHeart } from 'lucide-react';

export const Isa41EnemiesVanishRightHandChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          仇敵四級歸零與王室神學反轉圖（以賽亞書 41:11-13）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          敵意節節升級卻歸於虛無・慈父大君親自攙扶你右手
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          反轉傳統哀歌與古巴比倫新年慶典王室套語，確立持續不斷的神聖保護
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-rose-300 dark:border-rose-700/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Swords className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
              仇敵四級升級（41:11-12）
            </span>
          </div>
          <ul className="text-xs text-stone-700 dark:text-stone-300 space-y-1.5">
            <li><span className="font-bold">1. 內心敵意：</span>向你發怒的 ➔ 抱愧蒙羞</li>
            <li><span className="font-bold">2. 司法控告：</span>與你相爭（<span className="italic">rîb</span>）➔ 如無有並滅亡</li>
            <li><span className="font-bold">3. 正面衝突：</span>與你爭競的 ➔ 找他們也找不著</li>
            <li><span className="font-bold">4. 全面開戰：</span>與你爭戰的 ➔ 雙重歸零（<span className="italic">ʾayin / ʾepes</span>）</li>
          </ul>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <HandHeart className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              王室神學反轉（41:13）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            攙扶你的右手（<span className="italic">maḥăzîq yĕmînekā</span>）
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            古巴比倫 <span className="italic">Akitu</span> 新年典禮中「瑪爾杜克握住帝王右手」的宮廷套語，在此被翻轉為創造主對軟弱子民的持續慈父牽引（互參詩 73:23）
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center flex items-center justify-center gap-2">
        <Ban className="w-4 h-4 text-purple-700 dark:text-purple-300 shrink-0" />
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          恩典核心：不是靠人微弱的手緊抓神，而是全能慈父持續緊握我們的右手，使一切控告歸於虛無
        </p>
      </div>
    </div>
  );
};

export default Isa41EnemiesVanishRightHandChart;
