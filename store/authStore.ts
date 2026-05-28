import { create } from "zustand";

interface AuthState {
  isVaultCreated: boolean;
  isUnlocked: boolean;

  setVaultCreated: (value: boolean) => void;
  setUnlocked: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isVaultCreated: false,
  isUnlocked: false,

  setVaultCreated: (value) => set({ isVaultCreated: value }),

  setUnlocked: (value) => set({ isUnlocked: value }),
}));
