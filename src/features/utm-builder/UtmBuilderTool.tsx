"use client";

import { useMemo, useState } from "react";
import CopyButton from "@/components/CopyButton";
import { buildUtmUrl } from "@/lib/utm";

export default function UtmBuilderTool() {
  const [url, setUrl] = useState("");
  const [campaign, setCampaign] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");

  const output = useMemo(() => {
    return buildUtmUrl({
      url,
      campaign,
      source,
      medium,
    });
  }, [url, campaign, source, medium]);

  const showError =
    (url.trim().length > 0 || campaign.trim().length > 0) && output === "";

  return (
    <div className="rounded-2xl border p-5">
      <div className="grid gap-4">
        <div>
          <label className="text-sm font-medium">Site URL *</label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://site.com/landing"
            className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-200"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Campaign Name *</label>
          <input
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            placeholder="ocak_indirim"
            className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-200"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium">Source</label>
            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="facebook"
              className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-200"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Medium</label>
            <input
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
              placeholder="cpc"
              className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-200"
            />
          </div>
        </div>

        <div className="rounded-xl bg-zinc-50 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-medium">Oluşturulan UTM Link</div>
              <div className="mt-1 text-xs text-zinc-600">
                Boş alanlar eklenmez, URL encode otomatik yapılır.
              </div>
            </div>
            <CopyButton text={output} />
          </div>

          <div className="mt-3 break-all rounded-lg border bg-white p-3 text-sm">
            {output || (
              <span className="text-zinc-500">
                URL ve Campaign girince burada link oluşacak.
              </span>
            )}
          </div>

          {showError && (
            <div className="mt-2 text-sm text-red-600">
              URL formatını kontrol et (örn: site.com veya https://site.com).
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
