export type UtmParams = {
  url: string; // base URL
  campaign: string;
  source?: string;
  medium?: string;
  term?: string;
  content?: string;
};

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  // http(s) yoksa ekle
  if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
  return trimmed;
}

export function buildUtmUrl(params: UtmParams): string {
  const base = normalizeUrl(params.url);
  if (!base || !params.campaign?.trim()) return "";

  let u: URL;
  try {
    u = new URL(base);
  } catch {
    return ""; // invalid URL
  }

  const sp = u.searchParams;

  // zorunlu
  sp.set("utm_campaign", params.campaign.trim());

  // opsiyonel
  if (params.source?.trim()) sp.set("utm_source", params.source.trim());
  if (params.medium?.trim()) sp.set("utm_medium", params.medium.trim());
  if (params.term?.trim()) sp.set("utm_term", params.term.trim());
  if (params.content?.trim()) sp.set("utm_content", params.content.trim());

  return u.toString();
}
