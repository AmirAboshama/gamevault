"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES, CATEGORY_LABELS } from "@/types/game";

export default function CategoryTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = pathname === "/" ? searchParams.get("category") ?? "mmorpg" : null;

  return (
    <ul className="flex items-center gap-1 whitespace-nowrap">
      {CATEGORIES.map((category) => {
        const isActive = category === activeCategory;
        return (
          <li key={category}>
            <Link
              href={`/?category=${category}`}
              className={`inline-block rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-ludex-accent text-ludex-accent-ink"
                  : "text-ludex-muted hover:text-white hover:bg-ludex-surface-alt"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              {CATEGORY_LABELS[category]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
