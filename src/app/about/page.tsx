import type { Metadata } from "next";
import { AboutViewer } from "@/components/AboutViewer";

export const metadata: Metadata = {
  title: "平台簡介・架構、優點與比較",
  description: "深入了解「靈修推基古 (QT with Tychicus)」的平台異象、六大核心架構柱石、六軌分流牧養矩陣、「以詩篇學習禱告」權威禱讀設計、「阿咕信箱」信仰問答專欄、權威註釋書底層，以及三方橫向評比矩陣。",
  openGraph: {
    title: "平台簡介・架構、優點與比較 | 靈修推基古 (QT with Tychicus)",
    description: "深入了解「靈修推基古 (QT with Tychicus)」的平台異象、六大核心架構柱石、六軌分流牧養矩陣、「以詩篇學習禱告」權威禱讀設計、「阿咕信箱」信仰問答專欄、權威註釋書底層，以及三方橫向評比矩陣。",
    siteName: "靈修推基古 (QT with Tychicus)",
  },
};

export default function AboutPage() {
  return <AboutViewer />;
}
