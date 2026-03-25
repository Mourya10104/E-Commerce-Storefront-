"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SortDropdown({ currentSort }: { currentSort?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    if (e.target.value) {
      params.set("sort", e.target.value);
    } else {
      params.delete("sort");
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="relative group min-w-[200px]">
      <select
        className="w-full h-11 pl-5 pr-10 rounded-full border border-gray-200 bg-white text-xs font-black uppercase tracking-widest text-primary focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all cursor-pointer appearance-none shadow-sm hover:border-accent hover:shadow-md"
        onChange={handleSortChange}
        value={currentSort || ""}
      >
        <option value="">SORT BY: RELEVANCE</option>
        <option value="price_asc">PRICE: LOW TO HIGH</option>
        <option value="price_desc">PRICE: HIGH TO LOW</option>
        <option value="popularity">POPULARITY</option>
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-accent transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
