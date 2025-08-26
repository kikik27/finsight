import type { IThemeStore } from "@/types/theme";
import { create } from "zustand";

const useTheme = create<IThemeStore>((set) => ({
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));

export default useTheme;
