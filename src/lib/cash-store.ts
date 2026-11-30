"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CASH_DEFAULTS, type CashConfig } from "@/data/commercial/cash";

/**
 * Shared modeled-timing configuration for the Book II modules (F1/F2/F5).
 * Persisted locally: the assumption set the CEO challenges survives navigation.
 */
interface CashStoreState extends CashConfig {
  set: <K extends keyof CashConfig>(key: K, value: CashConfig[K]) => void;
  reset: () => void;
}

export const useCashStore = create<CashStoreState>()(
  persist(
    (set) => ({
      ...CASH_DEFAULTS,
      set: (key, value) => set({ [key]: value } as Partial<CashConfig>),
      reset: () => set({ ...CASH_DEFAULTS }),
    }),
    { name: "achala-cash-config", storage: createJSONStorage(() => localStorage), version: 1 }
  )
);
