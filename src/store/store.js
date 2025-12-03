import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/themeSlice";
// creating our store

const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

export { store };
