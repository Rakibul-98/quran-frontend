"use client";

import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/app/redux/store";
import { hydrateFontSettings, loadFromStorage } from "@/app/redux/slices/fontSlice";
import { hydrateTheme, loadTheme } from "@/app/redux/slices/uiSlice";

function Hydrator() {
  const hydrated = useRef(false);
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;

    // Fonts
    store.dispatch(hydrateFontSettings(loadFromStorage()));

    // Theme – apply to <html> and sync store
    const theme = loadTheme();
    store.dispatch(hydrateTheme(theme));
    document.documentElement.setAttribute("data-theme", theme);
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <Hydrator />
      {children}
    </Provider>
  );
}
