"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/meta-reklam-metni-karakter-sayaci", label: "Karakter Sayacı" },
  { href: "/utm-link-olusturucu", label: "UTM Oluşturucu" },
];

export default function ToolTabs() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-2 rounded-full bg-violet-50 p-1">
      {tabs.map((t) => {
        const active = pathname === t.href;

        return (
          <Link
            key={t.href}
            href={t.href}
            className={[
              "rounded-full px-3 py-1.5 text-sm font-medium transition",
              active
                ? "bg-violet-600 text-white shadow-sm"
                : "text-violet-700 hover:bg-white/70 hover:text-violet-900",
            ].join(" ")}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
