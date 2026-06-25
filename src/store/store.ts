import { configureStore } from "@reduxjs/toolkit";
import { slice } from "./showSlice";

export const store = configureStore({
  reducer: {
    films: slice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
