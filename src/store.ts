import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoinId as Id } from './types/crypto.ts';
type Favorites = { ids: Id[]; toggle: (id: Id) => void };
export const useFavorites = create<Favorites>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set(({ ids }) => ({
          ids: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
        })),
    }),
    { name: 'pulso-favoritos', partialize: ({ ids }) => ({ ids }) },
  ),
);
