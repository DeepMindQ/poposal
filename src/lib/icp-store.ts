"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { ICP_DEFAULTS, type IcpState } from "@/data/commercial/icp";

/**
 * ICP calculator state — persisted locally so the CEO's gate choices survive
 * navigation across chapters (the downstream coverage display reads this).
 */
interface IcpStoreState extends IcpState {
  setEmployees: (min: number) => void;
  setRevenue: (aed: number) => void;
  setEmirates: (n: number) => void;
  setFit: (key: "technologyDemand" | "outsourcingSuitability" | "procurementAccessibility" | "decisionMakerAccess" | "recurringPotential", v: number) => void;
  reset: () => void;
}

export const useIcpStore = create<IcpStoreState>()(
  persist(
    (set) => ({
      ...ICP_DEFAULTS,
      setEmployees: (min) => set({ minEmployees: min }),
      setRevenue: (aed) => set({ minRevenueAed: aed }),
      setEmirates: (n) => set({ emirates: Math.max(1, Math.min(7, Math.round(n))) }),
      setFit: (key, v) => set({ [key]: Math.max(0, Math.min(100, Math.round(v))) } as Partial<IcpStoreState>),
      reset: () => set({ ...ICP_DEFAULTS }),
    }),
    { name: "achala-icp", storage: createJSONStorage(() => localStorage), version: 1 }
  )
);
