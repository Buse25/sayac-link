import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Sayaç & Link Araçları",
  description:
    "Meta reklam metni karakter sayacı ve Google Analytics uyumlu UTM link oluşturucu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-gradient-to-b from-violet-50 to-white text-zinc-900">
        <Header />
        <main>
          <Container>{children}</Container>
        </main>
        <footer className="mt-12 border-t border-violet-100/60">
          <Container>
            <div className="py-6 text-sm text-zinc-500">
              © {new Date().getFullYear()} Sayac-Link — ücretsiz mini araçlar
            </div>
          </Container>
        </footer>

      </body>
    </html>
  );
}
