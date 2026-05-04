"use client";

import { Play, Pause, Loader2, PlayCircle, BookOpenText, Bookmark, MenuIcon, DotIcon, Share, Share2, Copy, CopyX, CopyCheck, Link2 } from "lucide-react";
import type { Ayah } from "@/lib/types";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { ARABIC_FONT_CLASSES } from "@/lib/utils";
import { useState } from "react";

interface AyahCardProps {
  ayah: Ayah;
  arabicFont: string;
  arabicFontSize: number;
  translationFontSize: number;
}

export function AyahCard({
  ayah,
  arabicFont,
  arabicFontSize,
  translationFontSize,
}: AyahCardProps) {
  const { play, isPlaying, loading } = useAudioPlayer();
  const playing = isPlaying(ayah.surahId, ayah.ayahNumber);
  const fontClass = ARABIC_FONT_CLASSES[arabicFont] ?? "font-amiri";

  const handleAudio = () => play(ayah.surahId, ayah.ayahNumber);

  const [actionsOpen, setActionsOpen] = useState(false);

  const BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

  const cleanedArabicText =
    ayah.surahId !== 1 && ayah.arabicText.startsWith(BISMILLAH)
      ? ayah.arabicText.replace(BISMILLAH, "").trim()
      : ayah.arabicText;

  return (
    <>
      <div className="ayah-card fade-in ">
        {/* Top row: verse number badge + audio button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div style={{
            fontSize: 16,
            fontWeight: 600,
            color: "var(--accent)",
            letterSpacing: "0.02em",
          }}>
            {ayah.surahId}:{ayah.ayahNumber}
          </div>
          {/* action toggle button */}
          <button className="md:hidden" onClick={() => setActionsOpen(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="text-icon-color"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0"></path></svg>
          </button>

        </div>

        {/* Arabic text */}
        <div className="flex gap-7 ">
          {/* action buttons */}
          <div className="hidden md:flex flex-col justify-between items-center gap-2 text-[#959696]">

            <button
              className={`audio-btn ${playing ? "playing" : ""}`}
              onClick={handleAudio}
              title={playing ? "Pause" : "Play"}
              disabled={loading && !playing}
            >
              {loading && playing ? (
                <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
              ) : playing ? (
                <Pause size={16} />
              ) : (
                <Play size={16} />
              )}
            </button>

            <BookOpenText size={18} />

            <Bookmark size={18} />

            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="text-icon-color"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0"></path></svg>
          </div>
          <div className="w-full">
            <p
              className={`arabic-text ${fontClass}`}
              style={{
                fontSize: arabicFontSize,
                fontFamily: arabicFont === "Amiri" ? `var(--font-amiri), serif`
                  : arabicFont === "Scheherazade New" ? `var(--font-scheherazade), serif`
                    : arabicFont === "Lateef" ? `var(--font-lateef), serif`
                      : arabicFont === "Noto Naskh Arabic" ? `var(--font-noto-naskh), serif`
                        : `"${arabicFont}", serif`,
                color: "var(--text-primary)",
                marginBottom: 16,
              }}
            >
              {cleanedArabicText}
            </p>
            <p style={{
              fontSize: 13,

              color: "var(--text-muted)",
              marginBottom: 6,
            }}>
              SAHEEH INTERNATIONAL
            </p>

            {/* Translation */}
            <p
              style={{
                fontSize: translationFontSize,
                lineHeight: 1.7,
              }}
            >
              {ayah.translationEn}
            </p>
          </div>
        </div>

      </div>
      {/* Mobile Action Sheet */}
      {actionsOpen && (
        <>
          {/* Overlay */}
          <div
            className="mobile-overlay"
            onClick={() => setActionsOpen(false)}
            style={{ zIndex: 40 }}
          />

          {/* Bottom Sheet */}
          <div className={`action-sheet ${actionsOpen ? "open" : ""}`}>
            <div className="action-item" onClick={handleAudio}>
              {loading && playing ? (
                <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
              ) : playing ? (
                <>
                  <Pause size={18} />
                  <span>Pause</span>
                </>

              ) : (
                <>
                  <Play size={18} />
                  <span>Play</span>
                </>
              )}
            </div>

            <div className="action-item">
              <BookOpenText size={18} /> <span>Tafsir</span>
            </div>

            <div className="action-item">
              <Bookmark size={18} /> <span>Bookmark</span>
            </div>

            <div className="action-item">
              <Copy size={18} /> <span>Ayah Copy</span>
            </div>

            <div className="action-item">
              <Link2 size={18} /> <span>Copy Link</span>
            </div>

            <div className="action-item">
              <Share2 size={18} /> <span>Ayah Share</span>
            </div>
          </div>
        </>
      )}
    </>

  );
}
