import React from 'react';
import { HeartHandshake, Footprints, ArrowRight } from 'lucide-react';

export const Cor2Ch12FatherlyEdificationChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-teal-50 via-stone-50 to-purple-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-teal-950/30 rounded-2xl border border-teal-200/80 dark:border-teal-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-teal-800 dark:text-teal-300 bg-teal-100/80 dark:bg-teal-900/50 rounded-full">
          為父捨己倫理與清白反問結構圖（哥林多後書 12:14-18）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          從「費財」遞進至「全然耗盡自己」與四道連珠清白自證
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          以父母為兒女積財的家庭倫理取代希羅贊助制，並以預期否定與肯定反問擊碎捐款陰謀論
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-teal-500/70 dark:border-teal-700/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-200">
              12:14-15｜為父捨己的動詞遞進
            </span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            雙層因果鏈（<span className="italic">gar... gar</span>）：所求的是你們本身，不是財物；父母該為兒女積財（<span className="italic">thēsaurizō</span>）
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-teal-900 dark:text-teal-200 bg-teal-50 dark:bg-teal-950/50 p-2.5 rounded-lg">
            <span>主動：費財（<span className="italic">dapanēsō</span>）</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            <span>強化被動：全然耗盡自己（<span className="italic">ekdapanēthēsomai</span>，效法可 10:45）</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/70 dark:border-purple-700/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Footprints className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              12:16-18｜四道反問駁斥詭詐流言
            </span>
          </div>
          <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed">
            <li><span className="font-bold text-rose-700 dark:text-rose-300">前二問（<span className="italic">mē / mēti</span> 預期否定）：</span>差去的同工與提多佔過便宜（<span className="italic">pleonekteō</span>）嗎？絕無此事！</li>
            <li><span className="font-bold text-emerald-700 dark:text-emerald-300">後二問（<span className="italic">ou</span> 預期肯定）：</span>我們行事不同按一個聖靈、同走一條清白腳蹤嗎？必然如此！</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Cor2Ch12FatherlyEdificationChart;
