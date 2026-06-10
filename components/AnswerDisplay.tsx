"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import Katex from "./Katex";
import type { DetResult } from "@/lib/determinant";

export default function AnswerDisplay({ result }: { result: DetResult }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { cacheBust: true });
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div style={{ animation: "slideUp 0.25s ease-out both" }}>
      <div
        ref={cardRef}
        className="bg-white border border-[#E2E5EA] rounded-xl p-5 shadow-sm"
      >
        <p className="text-xs text-[#5B6470] uppercase tracking-widest mb-2">行列式の値</p>
        <div className="flex items-center gap-3">
          <div className="text-4xl font-bold text-[#FF5A36] flex-1">
            <Katex latex={result.valueLatex} />
          </div>
          <span className="text-xs font-medium text-[#1F8A5B] border border-[#1F8A5B] rounded-full px-3 py-1 whitespace-nowrap">
            ✓ 正確（誤差なし）
          </span>
        </div>
      </div>

      <div className="mt-2 flex justify-end">
        <button
          onClick={handleCopy}
          className="px-4 py-1.5 text-xs border border-[#E2E5EA] rounded-lg text-[#5B6470] hover:border-[#14161A] hover:text-[#14161A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36]"
        >
          {copied ? "コピーしました ✓" : "答えをコピー"}
        </button>
      </div>

      <p className="mt-3 text-xs text-[#5B6470] leading-relaxed">
        <strong className="text-[#1F8A5B]">精度について：</strong>
        すべての計算を JavaScript の BigInt による有理数（分数）演算で行っています。
        浮動小数点数を一切使わないため、丸め誤差ゼロで正確な答えを出せます。
      </p>

      {/* AD SLOT (未実装) */}
    </div>
  );
}
