"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type EntryKind = "decision" | "unresolved" | "action" | "nextStep";

export interface DiscussionEntry {
  id: string;
  kind: EntryKind;
  text: string;
  owner: string;
  /** for nextStep entries: target date, free text */
  when: string;
  createdAt: number;
}

interface DiscussionState {
  entries: DiscussionEntry[];
  meetingDate: string;
  attendees: string;
  add: (kind: EntryKind, text: string, owner?: string, when?: string) => void;
  update: (id: string, patch: Partial<Pick<DiscussionEntry, "text" | "owner" | "when">>) => void;
  remove: (id: string) => void;
  clearKind: (kind: EntryKind) => void;
  clearAll: () => void;
  setMeta: (patch: Partial<Pick<DiscussionState, "meetingDate" | "attendees">>) => void;
}

export const KIND_LABELS: Record<EntryKind, string> = {
  decision: "Decision recorded",
  unresolved: "Unresolved matter",
  action: "Action with owner",
  nextStep: "Agreed next step",
};

const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useDiscussion = create<DiscussionState>()(
  persist(
    (set) => ({
      entries: [],
      meetingDate: "",
      attendees: "",
      add: (kind, text, owner = "", when = "") =>
        set((s) => ({
          entries: [
            ...s.entries,
            { id: uid(), kind, text: text.trim(), owner: owner.trim(), when: when.trim(), createdAt: Date.now() },
          ],
        })),
      update: (id, patch) =>
        set((s) => ({
          entries: s.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        })),
      remove: (id) => set((s) => ({ entries: s.entries.filter((e) => e.id !== id) })),
      clearKind: (kind) => set((s) => ({ entries: s.entries.filter((e) => e.kind !== kind) })),
      clearAll: () => set({ entries: [] }),
      setMeta: (patch) => set(patch),
    }),
    {
      name: "achala-discussion-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
