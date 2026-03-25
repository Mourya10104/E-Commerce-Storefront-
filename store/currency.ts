import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Currency = {
  code: string;
  symbol: string;
  rate: number; // rate relative to USD
};

export const currencies: Record<string, Currency> = {
  USD: { code: "USD", symbol: "$", rate: 1 },
  EUR: { code: "EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", symbol: "£", rate: 0.79 },
  INR: { code: "INR", symbol: "₹", rate: 83.35 },
};

interface CurrencyState {
  currency: Currency;
  setCurrency: (code: string) => void;
  formatPrice: (amount: number) => string;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set, get) => ({
      currency: currencies.USD,
      setCurrency: (code: string) => {
        const selected = currencies[code];
        if (selected) set({ currency: selected });
      },
      formatPrice: (amount: number) => {
        const { currency } = get();
        const converted = amount * currency.rate;
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: currency.code,
        }).format(converted);
      },
    }),
    {
      name: "currency-storage",
    }
  )
);
