"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import Katex from "./Katex";
import type { DetResult } from "@/lib/determinant";

export default function StepList({ result }: { result: DetResult }) {
  const [open, setOpen] = useState(true);
  const stepsRef = useRef<HTMLDivElement>(null);

  async function handleSave() {
    if (!stepsRef.current) return;
    const dataUrl = await toPng(stepsRef.current, { cacheBust: true });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "steps.png";
    a.click();
  }

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 text-sm text-[#5B6470] hover:text-[#14161A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] rounded px-1"
          aria-expanded={open}
        >
          <span>{open ? "▴" : "▾"}</span>
          {open ? "途中式を隠す" : "途中式を見る"}
        </button>
        {open && (
          <button
            onClick={handleSave}
            className="text-xs border border-[#E2E5EA] rounded-lg px-3 py-1 text-[#5B6470] hover:border-[#14161A] hover:text-[#14161A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36]"
          >
            途中式を画像保存
          </button>
        )}
      </div>

      {open && (
        <div ref={stepsRef} className="bg-white border border-[#E2E5EA] rounded-xl p-4 space-y-3">
          {result.steps.map((step, i) => (
            <div key={i} className="border-l-2 border-[#E2E5EA] pl-3">
              <p className="text-xs text-[#5B6470] mb-1">{step.title}</p>
              <div className="overflow-x-auto text-sm">
                <Katex latex={step.latex} displayMode={false} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
