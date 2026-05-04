import { configureStore } from "@reduxjs/toolkit";
import { quranApi } from "./api/quranApi";
import fontReducer from "./slices/fontSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    [quranApi.reducerPath]: quranApi.reducer,
    font: fontReducer,
    ui:   uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(quranApi.middleware),
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
