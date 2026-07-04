import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CategoryTabs from "@/components/games/CategoryTabs";
import NavAuthLinks from "@/components/layout/NavAuthLinks";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ludex-border bg-ludex-surface/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src="/logo.png" alt="" width={28} height={28} className="h-7 w-7 rounded-sm" />
            <span className="text-lg font-semibold tracking-tight text-white">GameVault</span>
          </Link>
          <nav className="overflow-x-auto">
            <Suspense fallback={null}>
              <CategoryTabs />
            </Suspense>
          </nav>
          <div className="shrink-0">
            <Suspense fallback={null}>
              <NavAuthLinks />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
