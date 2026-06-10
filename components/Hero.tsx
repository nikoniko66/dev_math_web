import DeterminantCalculator from "./DeterminantCalculator";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-16 px-4 text-center">
      {/* logo */}
      <div className="inline-block mb-6">
        <span className="text-3xl font-bold text-[#14161A] tracking-tight">
          <span className="text-[#5B6470]">|</span>
          ぴたり
          <span className="text-[#5B6470]">|</span>
        </span>
      </div>

      <h1 className="text-4xl font-bold text-[#14161A] leading-tight mb-4">
        手計算、合ってた？
      </h1>
      <p className="text-[#5B6470] text-base mb-8 max-w-sm mx-auto">
        3×3 までの行列式を、分数のまま正確に。<br />
        途中式つきで、一瞬で確かめられます。
      </p>

      <Link
        href="/determinant"
        className="inline-block px-8 py-3 rounded-xl bg-[#FF5A36] text-white font-semibold text-base hover:bg-[#e04d2c] transition mb-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] focus-visible:ring-offset-2"
      >
        いますぐ検算する
      </Link>

      {/* live demo */}
      <div className="border border-[#E2E5EA] rounded-2xl p-6 bg-white shadow-sm max-w-sm mx-auto">
        <p className="text-xs text-[#5B6470] uppercase tracking-widest mb-4">ライブデモ</p>
        <DeterminantCalculator compact />
      </div>
    </section>
  );
}
