import UtmBuilderTool from "@/features/utm-builder/UtmBuilderTool";

export const metadata = {
  title: "UTM Link Oluşturucu",
  description:
    "Google Analytics uyumlu UTM link oluşturma aracı. URL encode, anında çıktı ve tek tık kopyalama.",
};

export default function Page() {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        UTM Link Oluşturucu
      </h1>
      <p className="mt-2 text-zinc-600">
        URL ve kampanya bilgilerini gir, UTM linkini otomatik üretelim.
      </p>

      <div className="mt-6">
        <UtmBuilderTool />
      </div>
    </div>
  );
}
