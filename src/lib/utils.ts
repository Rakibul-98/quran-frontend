import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ARABIC_FONT_CLASSES: Record<string, string> = {
  "Amiri":              "font-amiri",
  "Scheherazade New":   "font-scheherazade",
  "Lateef":             "font-lateef",
  "Noto Naskh Arabic":  "font-noto-naskh",
};

export const FONT_STORAGE_KEY = "quran_font_settings";

export const DEFAULT_FONT_SETTINGS = {
  arabicFont:          "Amiri" as const,
  arabicFontSize:      32,
  translationFontSize: 16,
};
