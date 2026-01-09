"use client";

import { useState } from "react";

type Props = {
  text: string;
  label?: string;
  className?: string;
};

export default function CopyButton({ text, label = "Kopyala", className }: Props) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // Fallback (bazı browser/izin durumlarında)
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);

      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      disabled={!text}
      className={[
  "rounded-xl px-3 py-2 text-sm font-medium transition",
  "border",
  text
    ? "border-violet-200 bg-white hover:bg-violet-50 hover:border-violet-300"
    : "cursor-not-allowed opacity-50 border-zinc-200 bg-white",
  copied ? "border-green-600" : "",
  "focus:outline-none focus:ring-2 focus:ring-violet-200",
  className ?? "",
].join(" ")}

    >
      {copied ? "✔ Kopyalandı" : label}
    </button>
  );
}
