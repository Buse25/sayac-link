import MetaCounterTool from "@/features/meta-counter/MetaCounterTool";

export const metadata = {
  title: "Meta Reklam Metni Karakter Sayacı",
  description:
    "Meta (Facebook/Instagram) reklam metinleri için karakter sayısı, limit ve kalan gösteren ücretsiz araç.",
};

export default function Page() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        Meta Reklam Metni Karakter Sayacı
      </h1>
      <p className="mt-2 text-zinc-600">
        Metnini yapıştır, alanlara ayıralım ve limitleri anında kontrol edelim.
      </p>

      <div className="mt-6">
        <MetaCounterTool />
      </div>

      {/* SEO + açıklama içeriği */}
      <div className="mt-10 space-y-3 text-sm text-zinc-700">
        <h2 className="text-base font-semibold text-zinc-900">
          Facebook / Instagram reklam metni karakter limitleri
        </h2>
        <p>
          Bu ücretsiz araç, Meta reklam metinlerini (Primary Text, Headline,
          Description) anında sayar ve limitlere göre yeşil / sarı / kırmızı
          uyarı verir. “meta reklam metni karakter sayacı” ve “facebook ads
          character limit” aramalarında hızlı kontrol için kullanılabilir.
        </p>

        <h3 className="text-base font-semibold text-zinc-900">Sık sorulanlar</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>Metni tek kutuya yapıştırırsın, sistem alanlara otomatik ayırır.</li>
          <li>
            Label kullanmazsan 3 paragrafı sırayla alanlara dağıtır (boş satır
            ile ayır).
          </li>
          <li>Her alanı tek tıkla kopyalayabilirsin.</li>
        </ul>

        <p className="text-xs text-zinc-500">
          Not: Limitler reklam formatı/placement’a göre değişebilir. Bu sayfadaki
          limitler hızlı kontrol için yaygın kullanılan değerlerle verilmiştir.
        </p>
      </div>
    </div>
  );
}
