import CopyButton from "@/components/CopyButton";
import { countChars } from "@/lib/metaText";
import { getStatus, statusClasses } from "@/lib/constants";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function MetaFieldCard({
  title,
  text,
  limit,
}: {
  title: string;
  text: string;
  limit: number;
}) {
  const count = countChars(text);
  const remaining = limit - count;
  const status = getStatus(count, limit);
  const cls = statusClasses(status);

  const pct = limit > 0 ? clamp(Math.round((count / limit) * 100), 0, 200) : 0;

  return (
    <div className={["rounded-2xl border p-5 shadow-sm", cls.border, "bg-white"].join(" ")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-zinc-900">{title}</div>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-600">
            <span className={["rounded-full px-2 py-0.5 font-medium", cls.badge].join(" ")}>
              {count} / {limit}
            </span>
            <span className="text-zinc-600">
              {remaining >= 0 ? `Kalan: ${remaining}` : `Aşıldı: ${Math.abs(remaining)}`}
            </span>
          </div>

          {/* Progress */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
            <div
              className={[
                "h-full rounded-full transition-all",
                status === "green"
                  ? "bg-green-500"
                  : status === "yellow"
                  ? "bg-amber-500"
                  : "bg-red-500",
              ].join(" ")}
              style={{ width: `${Math.min(pct, 100)}%` }}
            />
          </div>
          <div className="mt-1 text-[11px] text-zinc-500">%{Math.min(pct, 100)} dolu</div>
        </div>

        <CopyButton text={text} label="Kopyala" />
      </div>

      <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/40 p-4 text-sm text-zinc-800">
        {text ? (
          <div className="whitespace-pre-wrap break-words leading-relaxed">{text}</div>
        ) : (
          <span className="text-zinc-500">Bu alan henüz boş.</span>
        )}
      </div>
    </div>
  );
}
