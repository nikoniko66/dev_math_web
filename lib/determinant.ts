import { Fraction } from "./fraction";

export interface Step {
  title: string;
  latex: string;
}

export interface DetResult {
  value: Fraction;
  valueLatex: string;
  steps: Step[];
}

function absF(f: Fraction): Fraction {
  return f.isNeg() ? new Fraction(-f.n, f.d) : f;
}

/**
 * Build a sum string from (net-signed coefficient, body) pairs.
 * Never produces double signs (e.g. "- -3" or "+ -3").
 */
function buildTermSum(
  terms: Array<{ coeff: Fraction; body: string; multiply?: boolean }>
): string {
  return terms
    .map(({ coeff, body, multiply = false }, i) => {
      const abs = absF(coeff);
      const isOne = abs.n === 1n && abs.d === 1n;
      const bodyWithCoeff = isOne
        ? body
        : multiply
        ? `${abs.toLatex()} \\cdot ${body}`
        : `${abs.toLatex()}${body}`;
      if (i === 0) return coeff.isNeg() ? `- ${bodyWithCoeff}` : bodyWithCoeff;
      return coeff.isNeg() ? ` - ${bodyWithCoeff}` : ` + ${bodyWithCoeff}`;
    })
    .join("");
}

/** Build a sum string from plain Fraction values. Never produces double signs. */
function fractionSum(terms: Fraction[]): string {
  return terms
    .map((t, i) => {
      if (i === 0) return t.toLatex();
      if (t.isNeg()) return ` - ${absF(t).toLatex()}`;
      return ` + ${t.toLatex()}`;
    })
    .join("");
}

function matrixToLatex(matrix: Fraction[][], env: "vmatrix" | "pmatrix" = "vmatrix"): string {
  const rows = matrix.map((row) => row.map((f) => f.toLatex()).join(" & "));
  return `\\begin{${env}}${rows.join(" \\\\ ")}\\end{${env}}`;
}

function det2(m: Fraction[][]): Fraction {
  return m[0][0].mul(m[1][1]).sub(m[0][1].mul(m[1][0]));
}

function minor(matrix: Fraction[][], row: number, col: number): Fraction[][] {
  return matrix
    .filter((_, r) => r !== row)
    .map((r) => r.filter((_, c) => c !== col));
}

function det2Steps(matrix: Fraction[][]): DetResult {
  const [[a, b], [c, d]] = matrix;
  const ad = a.mul(d);
  const bc = b.mul(c);
  const value = ad.sub(bc);

  const mat = matrixToLatex(matrix);

  const step1: Step = {
    title: "行列式",
    latex: `\\det A = ${mat}`,
  };

  // ad - bc : net signed terms are [ad, -bc]
  const step2: Step = {
    title: "展開",
    latex: `= ${a.toLatex()} \\cdot ${d.toLatex()} - ${b.toLatex()} \\cdot ${c.toLatex()} = ${fractionSum([ad, bc.neg()])} = ${value.toLatex()}`,
  };

  return { value, valueLatex: value.toLatex(), steps: [step1, step2] };
}

function det3Steps(matrix: Fraction[][]): DetResult {
  const [r0] = matrix;
  const [a, b, c] = r0;

  const M00 = minor(matrix, 0, 0);
  const M01 = minor(matrix, 0, 1);
  const M02 = minor(matrix, 0, 2);

  const d00 = det2(M00);
  const d01 = det2(M01);
  const d02 = det2(M02);

  const term0 = a.mul(d00);
  const term1 = b.mul(d01);
  const term2 = c.mul(d02);
  const value = term0.sub(term1).add(term2);

  const mat = matrixToLatex(matrix);

  const step1: Step = {
    title: "行列式",
    latex: `\\det A = ${mat}`,
  };

  // net signed coefficients: [a, -b, c]
  const netA = a;
  const netB = b.neg();
  const netC = c;

  const step2: Step = {
    title: "第1行で余因子展開（符号: + − +）",
    latex: `= ${buildTermSum([
      { coeff: netA, body: matrixToLatex(M00) },
      { coeff: netB, body: matrixToLatex(M01) },
      { coeff: netC, body: matrixToLatex(M02) },
    ])}`,
  };

  function minorExpand(m: Fraction[][]): string {
    const [[p, q], [r, s]] = m;
    return `(${p.toLatex()} \\cdot ${s.toLatex()} - ${q.toLatex()} \\cdot ${r.toLatex()})`;
  }

  const step3: Step = {
    title: "小行列式を式で展開",
    latex: `= ${buildTermSum([
      { coeff: netA, body: minorExpand(M00) },
      { coeff: netB, body: minorExpand(M01) },
      { coeff: netC, body: minorExpand(M02) },
    ])}`,
  };

  const step4: Step = {
    title: "小行列式を数値化",
    latex: `= ${buildTermSum([
      { coeff: netA, body: `(${d00.toLatex()})`, multiply: true },
      { coeff: netB, body: `(${d01.toLatex()})`, multiply: true },
      { coeff: netC, body: `(${d02.toLatex()})`, multiply: true },
    ])}`,
  };

  // net signed products: [+term0, -term1, +term2]
  const s0 = term0;
  const s1 = term1.neg();
  const s2 = term2;

  const step5: Step = {
    title: "各項を計算",
    latex: `= ${fractionSum([s0, s1, s2])}`,
  };

  const step6: Step = {
    title: "合計（既約化）",
    latex: `= ${value.toLatex()}`,
  };

  return {
    value,
    valueLatex: value.toLatex(),
    steps: [step1, step2, step3, step4, step5, step6],
  };
}

function det3(m: Fraction[][]): Fraction {
  const [a, b, c] = m[0];
  return a.mul(det2(minor(m, 0, 0)))
    .sub(b.mul(det2(minor(m, 0, 1))))
    .add(c.mul(det2(minor(m, 0, 2))));
}

function det4Steps(matrix: Fraction[][]): DetResult {
  const row0 = matrix[0];
  // structural signs for row 0: +, -, +, -
  const signs = [1, -1, 1, -1];
  const minors = [0, 1, 2, 3].map((j) => minor(matrix, 0, j));
  const minorVals = minors.map((m) => det3(m));

  // net signed coefficients
  const netCoefs = row0.map((a, j) => signs[j] === 1 ? a : a.neg());
  const products = netCoefs.map((c, j) => c.mul(minorVals[j]));
  const value = products.reduce((acc, p) => acc.add(p), new Fraction(0n));

  const step1: Step = {
    title: "行列式",
    latex: `\\det A = ${matrixToLatex(matrix)}`,
  };

  const step2: Step = {
    title: "第1行で余因子展開（符号: + − + −）",
    latex: `= ${buildTermSum(
      [0, 1, 2, 3].map((j) => ({
        coeff: netCoefs[j],
        body: matrixToLatex(minors[j]),
      }))
    )}`,
  };

  const step3: Step = {
    title: "各 3×3 小行列式の値",
    latex: [0, 1, 2, 3]
      .map((j) => `${matrixToLatex(minors[j])} = ${minorVals[j].toLatex()}`)
      .join(",\\quad "),
  };

  const step4: Step = {
    title: "小行列式を数値化",
    latex: `= ${buildTermSum(
      [0, 1, 2, 3].map((j) => ({
        coeff: netCoefs[j],
        body: `(${minorVals[j].toLatex()})`,
        multiply: true,
      }))
    )}`,
  };

  const step5: Step = {
    title: "各項を計算",
    latex: `= ${fractionSum(products)}`,
  };

  const step6: Step = {
    title: "合計（既約化）",
    latex: `= ${value.toLatex()}`,
  };

  return {
    value,
    valueLatex: value.toLatex(),
    steps: [step1, step2, step3, step4, step5, step6],
  };
}

export function determinant(matrix: Fraction[][]): DetResult {
  const n = matrix.length;
  if (n === 2) return det2Steps(matrix);
  if (n === 3) return det3Steps(matrix);
  if (n === 4) return det4Steps(matrix);
  throw new Error(`Unsupported matrix size: ${n}`);
}
