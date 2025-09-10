import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("chat-theme") || "light",
  setTheme: (theme) => {
    // save in localStorage
    localStorage.setItem("chat-theme", theme);
    // update zustand store
    set({ theme });
    // apply globally to <html>
    document.querySelector("html").setAttribute("data-theme", theme);
  },
}));
