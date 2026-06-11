import { create } from "zustand";

interface AppStore {
  loading: boolean;
  setLoading: (loading: boolean) => void;

  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  loading: true,

  setLoading: (loading) =>
    set({
      loading,
    }),

  activeSection: "hero",

  setActiveSection: (section) =>
    set({
      activeSection: section,
    }),
}));