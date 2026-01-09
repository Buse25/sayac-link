"use client";

import { useMemo, useState } from "react";
import MetaFieldCard from "@/features/meta-counter/MetaFieldCard";
import { parseMetaInput } from "@/lib/metaText";
import { META_LIMITS } from "@/lib/constants";
import CopyButton from "@/components/CopyButton";

const ORNEK = `Metin: 🔥 Yaz indirimi başladı! Seçili ürünlerde %30’a varan fırsatlar.
Başlık: Yaz Fırsatları
Açıklama: Sınırlı süre`;

function formatliCikti(fields: { primary: string; headline: string; description: string }) {
  const lines: string[] = [];
  lines.push(`Metin: ${fields.primary || ""}`);
  lines.push(`Başlık: ${fields.headline || ""}`);
  lines.push(`Açıklama: ${fields.description || ""}`);
  return lines.join("\n");
}

export default function MetaCounterTool() {
  const [raw, setRaw] = useState("");

  const fields = useMemo(() => parseMetaInput(raw), [raw]);

  const allText = useMemo(() => formatliCikti(fields), [fields]);

  return (
    <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <label className="text-sm font-semibold text-zinc-900">
            Metni buraya yapıştır / yaz
          </label>
          <div className="mt-1 text-xs text-zinc-500">
            Tek kutu → otomatik ayırma → anında karakter kontrolü.
          </div>
        </div>

        {/* Copy All */}
        <CopyButton text={allText} label="Hepsini kopyala" />
      </div>

      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        rows={9}
        placeholder={ORNEK}
        className="mt-4 w-full rounded-2xl border border-violet-100 bg-white px-3 py-3 text-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-200"
      />

      {/* Daha okunur not kutusu */}
      <div className="mt-4 rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-sm text-zinc-700">
        <div className="font-semibold text-zinc-900">Nasıl kullanılır?</div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li>
            Şu formatla yapıştırırsan otomatik ayırır: <b>Metin:</b> / <b>Başlık:</b> / <b>Açıklama:</b>
          </li>
          <li>
            Label kullanmazsan, <b>boş satırlarla ayrılmış 3 paragrafı</b> sırayla alanlara dağıtır.
          </li>
          <li>
            Her alanı tek tek kopyalayabilir veya sağ üstten <b>Hepsini kopyala</b> diyebilirsin.
          </li>
        </ul>
        <div className="mt-2 text-xs text-zinc-500">
          Not: Limitler reklam formatı/placement’a göre değişebilir. Bu sayfa hızlı kontrol için yaygın limitleri kullanır.
        </div>
      </div>

      {/* Responsive grid: desktop’ta 2 kolon (headline+desc) */}
      <div className="mt-6 grid gap-4">
        <MetaFieldCard title="Meta Ana Metin (Primary Text)" text={fields.primary} limit={META_LIMITS.primary} />

        <div className="grid gap-4 md:grid-cols-2">
          <MetaFieldCard title="Meta Başlık (Headline)" text={fields.headline} limit={META_LIMITS.headline} />
          <MetaFieldCard title="Meta Açıklama (Description)" text={fields.description} limit={META_LIMITS.description} />
        </div>
      </div>
    </div>
  );
}
