import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FontSettings, ArabicFont } from "@/lib/types";
import { FONT_STORAGE_KEY, DEFAULT_FONT_SETTINGS } from "@/lib/utils";

const loadFromStorage = (): FontSettings => {
  if (typeof window === "undefined") return DEFAULT_FONT_SETTINGS;
  try {
    const raw = localStorage.getItem(FONT_STORAGE_KEY);
    return raw ? { ...DEFAULT_FONT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_FONT_SETTINGS;
  } catch {
    return DEFAULT_FONT_SETTINGS;
  }
};

const fontSlice = createSlice({
  name: "font",
  initialState: DEFAULT_FONT_SETTINGS as FontSettings,
  reducers: {
    hydrateFontSettings(state, action: PayloadAction<FontSettings>) {
      return action.payload;
    },
    setArabicFont(state, action: PayloadAction<ArabicFont>) {
      state.arabicFont = action.payload;
      if (typeof window !== "undefined")
        localStorage.setItem(FONT_STORAGE_KEY, JSON.stringify({ ...state }));
    },
    setArabicFontSize(state, action: PayloadAction<number>) {
      state.arabicFontSize = action.payload;
      if (typeof window !== "undefined")
        localStorage.setItem(FONT_STORAGE_KEY, JSON.stringify({ ...state }));
    },
    setTranslationFontSize(state, action: PayloadAction<number>) {
      state.translationFontSize = action.payload;
      if (typeof window !== "undefined")
        localStorage.setItem(FONT_STORAGE_KEY, JSON.stringify({ ...state }));
    },
  },
});

export const {
  hydrateFontSettings,
  setArabicFont,
  setArabicFontSize,
  setTranslationFontSize,
} = fontSlice.actions;

export default fontSlice.reducer;
export { loadFromStorage };
