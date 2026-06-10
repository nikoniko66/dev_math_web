"use client";

import katex from "katex";

interface KatexProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export default function Katex({ latex, displayMode = false, className }: KatexProps) {
  const html = katex.renderToString(latex, {
    throwOnError: false,
    displayMode,
  });
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
