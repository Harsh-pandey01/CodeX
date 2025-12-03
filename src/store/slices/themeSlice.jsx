import { createSlice } from "@reduxjs/toolkit";

const initialTheme = localStorage.getItem("theme") || "dark";

// apply theme on initial load (important)
document.documentElement.classList.toggle("dark", initialTheme === "dark");

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    theme: initialTheme,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";

      // update tailwind dark class on <html>
      document.documentElement.classList.toggle("dark", state.theme === "dark");

      // store in localStorage
      localStorage.setItem("theme", state.theme);
    },
  },
});

export default themeSlice.reducer;
export const { toggleTheme } = themeSlice.actions;
