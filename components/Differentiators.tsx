const items = [
  {
    title: "AI に聞くより速くて正確",
    desc: "決まった計算を関数で実行。毎回ブレない、待たない。",
  },
  {
    title: "分数のまま",
    desc: "教科書と同じ既約分数で答えるから、答え合わせがそのままできる。",
  },
  {
    title: "途中式が見える",
    desc: "余因子展開を 1 ステップずつ。なぜその答えになるかまで分かる。",
  },
];

export default function Differentiators() {
  return (
    <section className="px-4 py-12 max-w-lg mx-auto">
      <h2 className="text-xl font-bold text-[#14161A] text-center mb-8">3 つの価値</h2>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="border border-[#E2E5EA] rounded-xl p-5 bg-white">
            <p className="font-semibold text-[#14161A] mb-1">{item.title}</p>
            <p className="text-sm text-[#5B6470]">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
