import { create } from "zustand";

export const useStore = create((set) => ({
  name: "",
  password: "",
  darkMode: false, // global theme state

  setName: (name) => set({ name }),
  setPass: (password) => set({ password }),
  toggleTheme: () => set((state) => ({ darkMode: !state.darkMode })), // theme toggle
}));