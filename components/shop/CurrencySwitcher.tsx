"use client";

import { useCurrencyStore, currencies } from "@/store/currency";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/Button";
import { Globe } from "lucide-react";

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrencyStore();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-2 rounded-full border border-stone-200 dark:border-gray-800 px-3 hover:bg-stone-50 dark:hover:bg-gray-800 transition-all font-bold text-[10px] tracking-widest uppercase text-gray-500 dark:text-gray-400"
        >
          <Globe className="h-3 w-3" />
          {currency.code}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="rounded-2xl border-stone-100 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md p-1 min-w-[120px]">
        {Object.values(currencies).map((curr) => (
          <DropdownMenuItem
            key={curr.code}
            onClick={() => setCurrency(curr.code)}
            className={`flex items-center justify-between px-4 py-2.5 rounded-xl cursor-pointer text-xs font-bold transition-colors ${
              currency.code === curr.code 
                ? "bg-accent/10 text-accent" 
                : "text-gray-600 dark:text-gray-400 hover:bg-stone-50 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-white"
            }`}
          >
            <span>{curr.code} ({curr.symbol})</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
