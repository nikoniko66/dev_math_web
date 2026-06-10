import type { Metadata } from "next";
import Link from "next/link";
import DeterminantCalculator from "@/components/DeterminantCalculator";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "行列式の計算機｜ぴたり",
  description: "2×2・3×3 の行列式を余因子展開の途中式つきで計算。分数・小数入力対応。",
};

export default function DeterminantPage() {
  return (
    <div className="flex-1 flex flex-col max-w-xl mx-auto w-full">
      <header className="px-4 py-4 border-b border-[#E2E5EA] flex items-center justify-between">
        <Link
          href="/"
          className="text-[#5B6470] hover:text-[#14161A] text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] rounded"
        >
          ← トップへ
        </Link>
        <span className="font-bold text-[#14161A]">行列式計算ツール</span>
        <div className="w-16" />
      </header>

      <main className="flex-1 px-4 py-8">
        <h1 className="text-2xl font-bold text-[#14161A] mb-2">行列式の検算</h1>
        <p className="text-sm text-[#5B6470] mb-8">
          サイズを選んで数字を入力し、「計算する」を押してください。
        </p>
        <DeterminantCalculator />
      </main>

      <Footer />
    </div>
  );
}
