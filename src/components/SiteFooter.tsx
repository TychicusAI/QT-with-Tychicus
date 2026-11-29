import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-950/60 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4 text-xs sm:text-sm text-stone-500 dark:text-stone-400">
        {/* Top Row: Brand & Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
            <span className="font-extrabold text-stone-800 dark:text-stone-200">
              © 2026 靈修推基古 (QT with Tychicus)
            </span>
            <span className="hidden sm:inline">•</span>
            <span>青年、家庭、樂齡、宣教、微光與釋經每日研經靈修平台</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-2 gap-y-1 text-center sm:text-right">
            <span>
              由{" "}
              <a
                href="https://web.ntnu.edu.tw/~hslee/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 transition"
              >
                李鴻欣 (Hung-Shin Lee)
              </a>{" "}
              使用{" "}
              <a
                href="https://gemini.google.com/app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 transition"
              >
                Gemini
              </a>{" "}
              製作
            </span>
            <span>•</span>
            <span>
              有任何問題請
              <a
                href="mailto:hungshinlee@gmail.com"
                className="font-medium text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 transition"
              >
                來信
              </a>
              指教
            </span>
          </div>
        </div>

        {/* Bottom Row: License & Bible Attribution */}
        <div className="pt-3 border-t border-stone-200/70 dark:border-stone-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 text-center sm:text-left">
          <p className="leading-relaxed">
            除另有註明外，本站原創內容採{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 transition"
            >
              CC BY-NC-SA 4.0
            </a>{" "}
            授權（歡迎非商業轉載、分享與改編，請註明出處並採相同條款分享）·
            聖經經文引自《和合本》／《新標點和合本》
          </p>

          <Link
            href="/about#copyright"
            className="shrink-0 font-semibold text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 transition"
          >
            完整版權與授權說明
          </Link>
        </div>
      </div>
    </footer>
  );
}
