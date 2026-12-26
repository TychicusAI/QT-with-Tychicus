import React from 'react';
import { ArrowDown, Scale, Hammer, Crown } from 'lucide-react';

export const Isa41CourtroomIdolsChart: React.FC = () => {
  return (
    <div className="my-6 p-4 sm:p-6 bg-gradient-to-br from-purple-50 via-stone-50 to-indigo-50/50 dark:from-stone-900 dark:via-stone-900/95 dark:to-purple-950/30 rounded-2xl border border-purple-200/80 dark:border-purple-800/40 shadow-sm space-y-5">
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-purple-800 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 rounded-full">
          列國法庭對照與創世反諷結構圖（以賽亞書 41:1-7）
        </span>
        <h5 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 leading-snug">
          調度歷史的「我是他」vs. 靠鐵釘固定的搖晃偶像
        </h5>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
          承接 40:31「從新得力」骨牌詞彙開庭，以極致反諷揭穿外邦假神的荒謬
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-indigo-300 dark:border-indigo-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              開庭傳喚（41:1）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            眾海島靜默・從新得力
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            複用 40:31 詞組（<span className="italic">yăḥălîpû kōaḥ</span>），召集地極萬邦停止喧鬧、進入司法辯論（<span className="italic">Rîb</span>）
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border-2 border-purple-500/80 dark:border-purple-600/80 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
              主權核心（41:2-4）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            興起東方征服者・宣告「我是他」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            匿名預告古列如風掃碎秸，以神聖自顯公式（<span className="italic">ʾănî-hûʾ</span>）宣告從首先到末後的主權
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-stone-900/80 border border-amber-300 dark:border-amber-700/70 p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Hammer className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
              作坊反諷（41:5-7）
            </span>
          </div>
          <p className="text-sm font-bold text-stone-800 dark:text-stone-100">
            誇「焊得好」卻拿鐵釘「釘穩」
          </p>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            列邦戰兢互喊「壯膽吧」（<span className="italic">ḥăzaq</span>），拙劣模仿創世記「看著是好的」（<span className="italic">ṭôb</span>），卻怕偶像搖動
          </p>
        </div>
      </div>

      <div className="flex justify-center text-purple-500 dark:text-purple-400">
        <ArrowDown className="w-4 h-4" />
      </div>

      <div className="rounded-xl bg-purple-100/60 dark:bg-purple-950/40 border border-purple-300/70 dark:border-purple-800/50 p-3 text-center">
        <p className="text-xs sm:text-sm font-semibold text-purple-900 dark:text-purple-200">
          字根張力：列邦用鐵釘「釘穩」（<span className="italic">ḥzq</span>）假神，下一段耶和華卻親手「握住」（<span className="italic">ḥzq</span>）軟弱的選民
        </p>
      </div>
    </div>
  );
};

export default Isa41CourtroomIdolsChart;
