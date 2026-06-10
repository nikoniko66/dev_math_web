"use client";

import { useRef, useEffect, useState } from "react";
import MatrixInput from "./MatrixInput";
import AnswerDisplay from "./AnswerDisplay";
import StepList from "./StepList";
import { Fraction } from "@/lib/fraction";
import { determinant, type DetResult } from "@/lib/determinant";

type Size = 2 | 3 | 4;

const SAMPLE_2: string[][] = [["1", "2"], ["3", "4"]];
const SAMPLE_3: string[][] = [
  ["2", "1", "0"],
  ["1", "3", "1"],
  ["0", "1", "2"],
];
const SAMPLE_4: string[][] = [
  ["1", "2", "3", "4"],
  ["0", "5", "6", "7"],
  ["0", "0", "8", "9"],
  ["0", "0", "0", "2"],
];

function emptyGrid(size: Size): string[][] {
  return Array.from({ length: size }, () => Array(size).fill(""));
}

interface DeterminantCalculatorProps {
  compact?: boolean;
}

export default function DeterminantCalculator({ compact = false }: DeterminantCalculatorProps) {
  const [size, setSize] = useState<Size>(3);
  const [values, setValues] = useState<string[][]>(emptyGrid(3));
  const [result, setResult] = useState<DetResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [result]);

  function handleSizeChange(s: Size) {
    setSize(s);
    setValues(emptyGrid(s));
    setResult(null);
    setError(null);
  }

  function handleChange(r: number, c: number, val: string) {
    setValues((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = val;
      return next;
    });
    setResult(null);
    setError(null);
  }

  function handleClear() {
    setValues(emptyGrid(size));
    setResult(null);
    setError(null);
  }

  function handleSample() {
    const sample = size === 4 ? SAMPLE_4 : size === 3 ? SAMPLE_3 : SAMPLE_2;
    setValues(sample.map((row) => [...row]));
    setResult(null);
    setError(null);
  }

  function handleCalculate() {
    setError(null);
    try {
      const matrix = values.map((row) =>
        row.map((cell) => {
          const s = cell.trim();
          return s === "" ? new Fraction(0n) : Fraction.parse(s);
        })
      );
      const res = determinant(matrix);
      setResult(res);
    } catch {
      setError("入力を確認してください（整数・小数・分数 例: 2/3）");
    }
  }

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      {/* size toggle */}
      <div className="flex gap-2 justify-center">
        {([2, 3, 4] as Size[]).map((s) => (
          <button
            key={s}
            onClick={() => handleSizeChange(s)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] ${
              size === s
                ? "bg-[#14161A] text-white border-[#14161A]"
                : "bg-white text-[#5B6470] border-[#E2E5EA] hover:border-[#14161A]"
            }`}
          >
            {s}×{s}
          </button>
        ))}
      </div>

      {/* matrix input */}
      <MatrixInput
        size={size}
        values={values}
        onChange={handleChange}
        onClear={handleClear}
        onSample={handleSample}
      />

      {error && <p className="text-sm text-red-500 text-center">{error}</p>}

      {/* calculate button */}
      <button
        onClick={handleCalculate}
        className="w-full py-3 rounded-xl bg-[#FF5A36] text-white font-semibold text-base hover:bg-[#e04d2c] transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] focus-visible:ring-offset-2"
      >
        計算する
      </button>

      {/* result */}
      {result && (
        <div ref={resultRef}>
          <AnswerDisplay result={result} />
          <StepList result={result} />
        </div>
      )}
    </div>
  );
}
