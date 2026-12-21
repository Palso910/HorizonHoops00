import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartLine {
  sku: string;
  slug: string;
  name: string;
  color: string;
  size: string;
  priceCents: number;
  image: string;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (sku: string, qty: number) => void;
  remove: (sku: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (line, qty = 1) =>
        set((s) => {
          const ex = s.lines.find((l) => l.sku === line.sku);
          const lines = ex
            ? s.lines.map((l) => (l.sku === line.sku ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
            : [...s.lines, { ...line, qty }];
          return { lines, open: true };
        }),
      setQty: (sku, qty) =>
        set((s) => ({ lines: s.lines.map((l) => (l.sku === sku ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)) })),
      remove: (sku) => set((s) => ({ lines: s.lines.filter((l) => l.sku !== sku) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "hh-cart", skipHydration: true, partialize: (s) => ({ lines: s.lines }) }
  )
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty * l.priceCents, 0);
