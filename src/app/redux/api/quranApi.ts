import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Surah,
  SurahWithAyahs,
  Ayah,
  AudioData,
  SearchResult,
} from "@/lib/types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: { page: number; limit: number; total: number };
}

export const quranApi = createApi({
  reducerPath: "quranApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ["Surah", "Ayah"],
  endpoints: (builder) => ({
    // List all 114 surahs
    getSurahs: builder.query<Surah[], void>({
      query: () => "/surahs",
      transformResponse: (res: ApiResponse<Surah[]>) => res.data,
      providesTags: ["Surah"],
    }),

    // Single surah metadata
    getSurah: builder.query<Surah, number>({
      query: (id) => `/surahs/${id}`,
      transformResponse: (res: ApiResponse<Surah>) => res.data,
    }),

    // Surah with all ayahs
    getSurahWithAyahs: builder.query<SurahWithAyahs, number>({
      query: (id) => `/surahs/${id}/ayahs`,
      transformResponse: (res: ApiResponse<SurahWithAyahs>) => res.data,
    }),

    // Single ayah
    getAyah: builder.query<Ayah, { surahId: number; ayahNumber: number }>({
      query: ({ surahId, ayahNumber }) =>
        `/surahs/${surahId}/ayahs/${ayahNumber}`,
      transformResponse: (res: ApiResponse<Ayah>) => res.data,
    }),

    // Audio URL
    getAudioUrl: builder.query<
      AudioData,
      { surahId: number; ayahNumber: number }
    >({
      query: ({ surahId, ayahNumber }) =>
        `/surahs/${surahId}/ayahs/${ayahNumber}/audio`,
      transformResponse: (res: ApiResponse<AudioData>) => res.data,
    }),

    // Search
    searchAyahs: builder.query<
      SearchResult,
      { q: string; page?: number; limit?: number }
    >({
      query: ({ q, page = 1, limit = 20 }) =>
        `/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`,
      transformResponse: (
        res: ApiResponse<Ayah[]> & { meta: SearchResult["meta"] },
      ) => ({
        data: res.data,
        meta: res.meta!,
      }),
    }),
  }),
});

export const {
  useGetSurahsQuery,
  useGetSurahQuery,
  useGetSurahWithAyahsQuery,
  useGetAyahQuery,
  useGetAudioUrlQuery,
  useSearchAyahsQuery,
} = quranApi;
