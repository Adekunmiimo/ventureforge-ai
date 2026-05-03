"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Strategy } from "@/types/strategy";

type StrategyState = {
  strategies: Strategy[];
  current?: Strategy;

  setCurrent: (strategy?: Strategy) => void;
  save: (strategy: Strategy) => void;
  remove: (id: string) => void;
  clearCurrent: () => void;
  clearAll: () => void;
  getById: (id: string) => Strategy | undefined;
};

export const useStrategyStore = create<StrategyState>()(
  persist(
    (set, get) => ({
      strategies: [],
      current: undefined,

      setCurrent: (strategy) => {
        set({ current: strategy });
      },

      save: (strategy) => {
        set((state) => {
          const existingStrategies = state.strategies.filter(
            (item) => item.id !== strategy.id
          );

          return {
            current: strategy,
            strategies: [strategy, ...existingStrategies],
          };
        });
      },

      remove: (id) => {
        set((state) => {
          const updatedStrategies = state.strategies.filter(
            (item) => item.id !== id
          );

          return {
            strategies: updatedStrategies,
            current:
              state.current?.id === id ? undefined : state.current,
          };
        });
      },

      clearCurrent: () => {
        set({ current: undefined });
      },

      clearAll: () => {
        set({
          strategies: [],
          current: undefined,
        });
      },

      getById: (id) => {
        return get().strategies.find((strategy) => strategy.id === id);
      },
    }),
    {
      name: "ventureforge-strategies",
      partialize: (state) => ({
        strategies: state.strategies,
        current: state.current,
      }),
    }
  )
);