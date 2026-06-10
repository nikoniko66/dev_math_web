"use client";

import { useRef, useEffect, KeyboardEvent } from "react";

interface MatrixInputProps {
  size: 2 | 3 | 4;
  values: string[][];
  onChange: (row: number, col: number, val: string) => void;
  onClear: () => void;
  onSample: () => void;
}

export default function MatrixInput({ size, values, onChange, onClear, onSample }: MatrixInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[][]>([]);

  // Re-initialize refs array when size changes
  useEffect(() => {
    inputRefs.current = Array.from({ length: size }, () => Array(size).fill(null));
  }, [size]);

  // Auto-focus first cell on mount and when size changes
  useEffect(() => {
    inputRefs.current[0]?.[0]?.focus();
  }, [size]);

  function focusCell(r: number, c: number) {
    inputRefs.current[r]?.[c]?.focus();
    inputRefs.current[r]?.[c]?.select();
  }

  function handleKeyDown(r: number, c: number, e: KeyboardEvent<HTMLInputElement>) {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        if (c < size - 1) focusCell(r, c + 1);
        else if (r < size - 1) focusCell(r + 1, 0);
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (c > 0) focusCell(r, c - 1);
        else if (r > 0) focusCell(r - 1, size - 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (r > 0) focusCell(r - 1, c);
        break;
      case "ArrowDown":
      case "Enter":
        e.preventDefault();
        if (r < size - 1) focusCell(r + 1, c);
        else if (c < size - 1) focusCell(0, c + 1);
        break;
    }
  }

  function setRef(r: number, c: number) {
    return (el: HTMLInputElement | null) => {
      if (!inputRefs.current[r]) inputRefs.current[r] = [];
      inputRefs.current[r][c] = el;
    };
  }

  return (
    <div className="space-y-3">
      {/* matrix with bracket bars */}
      <div className="flex items-stretch justify-center gap-0">
        {/* left bar */}
        <div className="flex flex-col justify-stretch w-[3px]">
          <div className="flex-1 bg-[#14161A] rounded-full" />
        </div>

        {/* grid */}
        <div
          className="grid gap-1 px-3 py-1"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: size }, (_, r) =>
            Array.from({ length: size }, (_, c) => (
              <input
                key={`${size}-${r}-${c}`}
                ref={setRef(r, c)}
                type="text"
                inputMode="text"
                value={values[r]?.[c] ?? ""}
                onChange={(e) => onChange(r, c, e.target.value)}
                onKeyDown={(e) => handleKeyDown(r, c, e)}
                placeholder="0"
                aria-label={`行${r + 1} 列${c + 1}`}
                className={`
                  text-center font-mono
                  border border-[#E2E5EA] rounded-sm bg-white
                  text-[#14161A] placeholder-[#C0C5CC]
                  focus:outline-none focus:ring-2 focus:ring-[#FF5A36] focus:z-10
                  transition
                  ${size === 4 ? "w-11 h-11 text-sm" : "w-14 h-12 text-base"}
                `}
              />
            ))
          )}
        </div>

        {/* right bar */}
        <div className="flex flex-col justify-stretch w-[3px]">
          <div className="flex-1 bg-[#14161A] rounded-full" />
        </div>
      </div>

      {/* clear / sample */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={onClear}
          className="px-4 py-1.5 text-xs border border-[#E2E5EA] rounded-full text-[#5B6470] hover:border-[#14161A] hover:text-[#14161A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36]"
        >
          クリア
        </button>
        <button
          onClick={onSample}
          className="px-4 py-1.5 text-xs border border-[#E2E5EA] rounded-full text-[#5B6470] hover:border-[#14161A] hover:text-[#14161A] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36]"
        >
          サンプルを入れる
        </button>
      </div>
    </div>
  );
}
