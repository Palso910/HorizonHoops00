import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Unlock {
  id: string;
  kind: "badge" | "texture" | "cursor";
  name: string;
  desc: string;
}

/** Actions simples ou spéciales qui débloquent quelque chose. */
export const ACTION_REWARDS: Record<string, Unlock> = {
  cart: { id: "first-bucket", kind: "badge", name: "First Bucket", desc: "Premier panier. Le geste compte." },
  wishlist: { id: "scout", kind: "badge", name: "Scout", desc: "Un favori. Tu as l'œil." },
  newsletter: { id: "signal", kind: "badge", name: "Signal", desc: "Tu es sur la liste. Les drops arrivent avant les autres." },
  account: { id: "roster", kind: "badge", name: "Roster", desc: "Compte créé. Bienvenue dans le club." },
  order: { id: "starter", kind: "badge", name: "Starter", desc: "Première commande. Ça commence ici." },
  fullDrop: { id: "og-member", kind: "badge", name: "OG Member", desc: "Drop 0 complet. Tu as tout vu." },
};

interface ClubState {
  actions: string[];
  pending: Unlock | null;
  grant: (action: string) => void;
  clearPending: () => void;
}

export const useClub = create<ClubState>()(
  persist(
    (set, get) => ({
      actions: [],
      pending: null,
      grant: (action) => {
        if (get().actions.includes(action)) return;
        const reward = ACTION_REWARDS[action];
        set({ actions: [...get().actions, action], pending: reward ?? null });
      },
      clearPending: () => set({ pending: null }),
    }),
    { name: "hh-club", partialize: (s) => ({ actions: s.actions }) }
  )
);
