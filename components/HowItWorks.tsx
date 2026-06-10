const steps = [
  { label: "サイズを選ぶ", detail: "2×2 / 3×3" },
  { label: "数字を入れる", detail: "分数・小数も OK" },
  { label: "「計算する」を押す", detail: "答えと途中式が一瞬で出る" },
];

export default function HowItWorks() {
  return (
    <section className="px-4 py-12 max-w-lg mx-auto">
      <h2 className="text-xl font-bold text-[#14161A] text-center mb-8">使い方（3 ステップ）</h2>
      <div className="space-y-4">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-5">
            <div className="w-10 h-10 rounded-full border-2 border-[#FF5A36] text-[#FF5A36] font-bold text-lg flex items-center justify-center shrink-0">
              {i + 1}
            </div>
            <div>
              <p className="font-semibold text-[#14161A]">{s.label}</p>
              <p className="text-sm text-[#5B6470]">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
