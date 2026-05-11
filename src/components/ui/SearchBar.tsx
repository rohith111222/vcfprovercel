"use client";

import { useRouter, usePathname } from "next/navigation";
import { useTransition, useState } from "react";
import { Search, X } from "lucide-react";

export function SearchBar({ defaultValue }: { defaultValue?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [value, setValue] = useState(defaultValue ?? "");

  function handleSearch(term: string) {
    setValue(term);
    startTransition(() => {
      if (term) {
        router.push(`${pathname}?q=${encodeURIComponent(term)}`);
      } else {
        router.push(pathname);
      }
    });
  }

  return (
    <div className="relative">
      <Search
        size={16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#444] pointer-events-none"
      />
      <input
        type="search"
        placeholder="Search posts…"
        value={value}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full pl-11 pr-10 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#444] text-sm focus:outline-none focus:border-[#ecb221] focus:ring-1 focus:ring-[rgba(236,178,33,0.3)] transition-all duration-300 font-body"
      />
      {value && (
        <button
          onClick={() => handleSearch("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#888] transition-colors"
        >
          <X size={14} />
        </button>
      )}
      {isPending && (
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-[#ecb221] border-t-transparent animate-spin" />
      )}
    </div>
  );
}
