import DeterminantCalculator from "@/components/DeterminantCalculator";
import Differentiators from "@/components/Differentiators";
import UseCases from "@/components/UseCases";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1 max-w-xl mx-auto w-full px-4">
      {/* compact header */}
      <div className="pt-10 pb-6 text-center">
        <div className="inline-block mb-3">
          <span className="text-2xl font-bold text-[#14161A] tracking-tight">
            行列式計算ツール
          </span>
        </div>
        <p className="text-sm text-[#5B6470]">
          2×2・3×3・4×4 の行列式を計算します。分数のまま正確に、途中式つきで。
        </p>
      </div>

      {/* calculator — main focus */}
      <DeterminantCalculator />

      {/* info sections below */}
      <Differentiators />
      <HowItWorks />
      <UseCases />
      <Footer />
    </main>
  );
}
