import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Theme = "dark" | "light";

interface UIState {
  surahSidebarOpen: boolean;
  settingsPanelOpen: boolean;
  activeSurahId: number;
  searchQuery: string;
  activeView: "reader" | "search";
  mobileOverlayFor: "sidebar" | "settings" | null;
  currentlyPlayingAyah: { surahId: number; ayahNumber: number } | null;
  theme: Theme;
}

const THEME_KEY = "quran_theme";

const loadTheme = (): Theme => {
  if (typeof window === "undefined") return "dark";
  return (localStorage.getItem(THEME_KEY) as Theme) ?? "dark";
};

const initialState: UIState = {
  surahSidebarOpen: false,
  settingsPanelOpen: false,
  activeSurahId: 1,
  searchQuery: "",
  activeView: "reader",
  mobileOverlayFor: null,
  currentlyPlayingAyah: null,
  theme: "dark",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSurahSidebar(state) {
      state.surahSidebarOpen = !state.surahSidebarOpen;
      state.mobileOverlayFor = state.surahSidebarOpen ? "sidebar" : null;
    },
    setSurahSidebarOpen(state, action: PayloadAction<boolean>) {
      state.surahSidebarOpen = action.payload;
      state.mobileOverlayFor = action.payload ? "sidebar" : null;
    },
    toggleSettingsPanel(state) {
      state.settingsPanelOpen = !state.settingsPanelOpen;
      state.mobileOverlayFor = state.settingsPanelOpen ? "settings" : null;
    },
    closeSettingsPanel(state) {
      state.settingsPanelOpen = false;
      state.mobileOverlayFor = null;
    },
    setActiveSurah(state, action: PayloadAction<number>) {
      state.activeSurahId = action.payload;
      state.activeView = "reader";
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.activeView = action.payload.trim() ? "search" : "reader";
    },
    setActiveView(state, action: PayloadAction<UIState["activeView"]>) {
      state.activeView = action.payload;
    },
    closeMobileOverlay(state) {
      state.mobileOverlayFor = null;
      state.surahSidebarOpen = false;
      state.settingsPanelOpen = false;
    },
    setPlayingAyah(
      state,
      action: PayloadAction<{ surahId: number; ayahNumber: number } | null>,
    ) {
      state.currentlyPlayingAyah = action.payload;
    },
    hydrateTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        localStorage.setItem(THEME_KEY, state.theme);
        document.documentElement.setAttribute("data-theme", state.theme);
      }
    },
  },
});

export const {
  toggleSurahSidebar,
  setSurahSidebarOpen,
  toggleSettingsPanel,
  closeSettingsPanel,
  setActiveSurah,
  setSearchQuery,
  setActiveView,
  closeMobileOverlay,
  setPlayingAyah,
  hydrateTheme,
  toggleTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
export { loadTheme };
