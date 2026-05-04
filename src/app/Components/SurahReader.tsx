"use client";

import { useGetSurahWithAyahsQuery } from "@/app/redux/api/quranApi";
import { useAppSelector } from "@/hooks/useAppRedux";
import { AyahCard } from "./AyahCard";
import Image from "next/image";
import makkah from '../assets/mecca.webp'
import madinah from '../assets/madina.webp'
import bismillah from '../assets/bismillah.svg'

export function SurahReader() {
  const activeSurahId = useAppSelector((s) => s.ui.activeSurahId);
  const { arabicFont, arabicFontSize, translationFontSize } = useAppSelector(
    (s) => s.font
  );

  const { data: surah, isLoading, isError } = useGetSurahWithAyahsQuery(activeSurahId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="spinner" />
        <span style={{ fontSize: 13 }}>
          Loading surah…
        </span>
      </div>
    );
  }

  if (isError || !surah) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center gap-4"
      >
        <span style={{ fontSize: 32 }}>⚠️</span>
        <p>Could not load surah. Check back later.</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-100px)] overflow-y-scroll" style={{ flex: 1 }}>
      {/* Surah header */}
      <div className="flex flex-col gap-5 items-center text-center py-5! px-6! sm:flex-row sm:justify-between sm:text-left">
        <Image
          className="hidden sm:block"
          src={surah.revelationType === "Meccan" ? makkah : madinah}
          alt=""
          height={120}
          width={140}
          priority
        />

        <div className="flex-1 text-center">
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "0.05em",
              marginBottom: 4,
            }}
          >
            {surah.nameEnglish}
          </h2>

          <p className="text-(--text-muted) text-sm">
            Ayah-{surah.ayahCount}, {surah.revelationType === "Meccan" ? "Makkah" : "Madinah"}
          </p>
        </div>

        {surah.id !== 9 && surah.id !== 1 ? (
          <Image
            className="opacity-50"
            src={bismillah}
            alt=""
            height={100}
            width={200}
            priority
          />
        ) : (
          <div style={{ width: 200 }} /> // Placeholder to maintain spacing
        )}
      </div>

      {surah.ayahs.map((ayah) => (
        <AyahCard
          key={ayah.id}
          ayah={{ ...ayah, surahId: surah.id }}
          arabicFont={arabicFont}
          arabicFontSize={arabicFontSize}
          translationFontSize={translationFontSize}
        />
      ))}

      {/* Footer padding */}
      <div style={{ height: 80 }} />
    </div>
  );
}
