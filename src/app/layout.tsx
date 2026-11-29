import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://qt-with-tychicus.vercel.app";

const SITE_DESCRIPTION =
  "每日深度研經靈修平台，提供青年版、家庭版、樂齡版、宣教版、微光版與釋經版六大軌道，並收錄「阿咕信箱」信仰問答與聖經釋經參考書目，陪伴信徒在基督裡深耕神的話語。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "靈修推基古 (QT with Tychicus)",
    template: "%s | 靈修推基古 (QT with Tychicus)",
  },
  description: SITE_DESCRIPTION,
  applicationName: "靈修推基古 (QT with Tychicus)",
  verification: {
    // 取得 Google Search Console 的 HTML 標記 content 驗證碼後，
    // 可於 Vercel 設定環境變數 GOOGLE_SITE_VERIFICATION，或直接將下方替換為驗證碼字串
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
  openGraph: {
    title: "靈修推基古 (QT with Tychicus)",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "靈修推基古 (QT with Tychicus)",
    locale: "zh_TW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "靈修推基古 (QT with Tychicus)",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-TW"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("qtyouth_theme")||localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;if(t==="dark"||(!t&&d)){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark")}}catch(e){}})();`
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fbfbf9] dark:bg-[#090d16]">
        <div className="flex-1 flex flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
