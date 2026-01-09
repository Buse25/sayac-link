import Link from "next/link";

function ToolCard({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border p-5 transition hover:shadow-sm"
    >
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-1 text-sm text-zinc-600">{desc}</div>
      <div className="mt-4 text-sm font-medium text-zinc-900">Aç →</div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold tracking-tight">
        Ücretsiz Mini Araçlar
      </h1>
      <p className="mt-2 text-zinc-600">
        Meta reklam metni karakter limitlerini kontrol et, UTM linkini saniyeler
        içinde oluştur.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <ToolCard
          title="Meta Reklam Metni Karakter Sayacı"
          desc="Primary Text / Headline / Description alanlarını otomatik sayar, limit & kalan gösterir."
          href="/meta-reklam-metni-karakter-sayaci"
        />
        <ToolCard
          title="UTM Link Oluşturucu"
          desc="Google Analytics uyumlu UTM parametrelerini ekler, URL encode yapar, tek tık kopyalarsın."
          href="/utm-link-olusturucu"
        />
      </div>
    </div>
  );
}
