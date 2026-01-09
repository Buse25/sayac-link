import Link from "next/link";
import ToolTabs from "@/components/ToolTabs";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-violet-100/60 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600 text-white">
            S
          </span>
          <span>Sayac-Link</span>
        </Link>

        <ToolTabs />
      </div>
    </header>
  );
}
