export interface Surah {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  revelationType: "Meccan" | "Medinan";
  ayahCount: number;
}

export interface Ayah {
  id: number;
  surahId: number;
  ayahNumber: number;
  arabicText: string;
  translationEn: string;
  surah?: Pick<Surah, "nameEnglish" | "nameArabic" | "nameTranslation">;
}

export interface SurahWithAyahs extends Surah {
  ayahs: Ayah[];
}

export interface AudioData {
  surahId: number;
  ayahNumber: number;
  audioUrl: string;
}

export interface SearchResult {
  data: Ayah[];
  meta: { page: number; limit: number; total: number };
}

export type ArabicFont =
  | "Amiri"
  | "Scheherazade New"
  | "Lateef"
  | "Noto Naskh Arabic";

export interface FontSettings {
  arabicFont: ArabicFont;
  arabicFontSize: number;   // 20–60
  translationFontSize: number; // 12–24
}
