const cases = [
  {
    title: "連立 1 次方程式",
    desc: "係数行列の det ≠ 0 なら唯一解。クラメルの公式でも使う。",
  },
  {
    title: "逆行列の判定",
    desc: "det A ≠ 0 ⇔ A は正則（逆行列を持つ）。",
  },
  {
    title: "固有値・固有多項式",
    desc: "det(A − λE) = 0 を解いて固有値を求める。",
  },
  {
    title: "面積・体積",
    desc: "2 ベクトルが張る平行四辺形の面積、3 ベクトルが張る平行六面体の体積。",
  },
  {
    title: "ヤコビアン",
    desc: "重積分の変数変換で現れる行列式。",
  },
  {
    title: "ロンスキアン",
    desc: "微分方程式で解の 1 次独立性を判定する。",
  },
];

export default function UseCases() {
  return (
    <section className="px-4 py-12 max-w-lg mx-auto">
      <h2 className="text-xl font-bold text-[#14161A] text-center mb-2">行列式はいつ必要か</h2>
      <p className="text-sm text-[#5B6470] text-center mb-8">
        大学 1〜2 年の線形代数で頻繁に登場します
      </p>
      <div className="grid grid-cols-1 gap-3">
        {cases.map((c, i) => (
          <div key={i} className="flex gap-4 border border-[#E2E5EA] rounded-xl p-4 bg-white">
            <div className="text-lg font-bold text-[#E2E5EA] select-none w-6 shrink-0">
              {i + 1}
            </div>
            <div>
              <p className="font-semibold text-[#14161A] text-sm">{c.title}</p>
              <p className="text-xs text-[#5B6470] mt-0.5">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
