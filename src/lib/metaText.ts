type MetaFields = {
  primary: string;
  headline: string;
  description: string;
};

const LABELS = {
  primary: ["primary text", "primary", "metin", "metinler", "ana metin"],
  headline: ["headline", "başlık", "baslik", "title"],
  description: ["description", "açıklama", "aciklama", "desc"],
};

function normalizeLine(s: string) {
  return s.trim().toLowerCase();
}

function matchLabel(line: string): keyof MetaFields | null {
  const n = normalizeLine(line);

  for (const k of Object.keys(LABELS) as (keyof MetaFields)[]) {
    for (const label of LABELS[k]) {
      // "headline:" / "headline -" / "headline =" gibi başları yakala
      if (n.startsWith(label + ":") || n.startsWith(label + " -") || n.startsWith(label + " =")) {
        return k;
      }
      // "Headline" tek başına satırsa
      if (n === label) return k;
    }
  }

  return null;
}

function stripLabelPrefix(line: string) {
  // "Headline: xxx" -> "xxx"
  const idx = line.indexOf(":");
  if (idx >= 0) return line.slice(idx + 1).trim();
  const dashIdx = line.indexOf("-");
  if (dashIdx >= 0) return line.slice(dashIdx + 1).trim();
  const eqIdx = line.indexOf("=");
  if (eqIdx >= 0) return line.slice(eqIdx + 1).trim();
  return "";
}

export function parseMetaInput(raw: string): MetaFields {
  const text = (raw ?? "").replace(/\r\n/g, "\n").trim();

  const empty: MetaFields = { primary: "", headline: "", description: "" };
  if (!text) return empty;

  const lines = text.split("\n");

  // 1) Label bazlı parse
  let current: keyof MetaFields | null = null;
  const buckets: Record<keyof MetaFields, string[]> = {
    primary: [],
    headline: [],
    description: [],
  };

  let sawAnyLabel = false;

  for (const line of lines) {
    const key = matchLabel(line);
    if (key) {
      sawAnyLabel = true;
      current = key;

      const rest = stripLabelPrefix(line);
      if (rest) buckets[current].push(rest);
      continue;
    }

    if (current) {
      buckets[current].push(line);
    }
  }

  if (sawAnyLabel) {
    return {
      primary: buckets.primary.join("\n").trim(),
      headline: buckets.headline.join("\n").trim(),
      description: buckets.description.join("\n").trim(),
    };
  }

  // 2) Fallback: boş satırlarla ayrılmış bloklar (max 3)
  const blocks = text
    .split(/\n\s*\n/g)
    .map((b) => b.trim())
    .filter(Boolean);

  return {
    primary: blocks[0] ?? "",
    headline: blocks[1] ?? "",
    description: blocks[2] ?? "",
  };
}

export function countChars(s: string) {
  return (s ?? "").length;
}
