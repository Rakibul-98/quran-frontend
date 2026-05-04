"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "./useAppRedux";
import { setPlayingAyah } from "@/app/redux/slices/uiSlice";

export function useAudioPlayer() {
  const dispatch = useAppDispatch();
  const currentlyPlaying = useAppSelector((s) => s.ui.currentlyPlayingAyah);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [loading, setLoading] = useState(false);

  const buildUrl = (surahId: number, ayahNumber: number) => {
    const s = String(surahId).padStart(3, "0");
    const a = String(ayahNumber).padStart(3, "0");
    return `https://everyayah.com/data/Alafasy_128kbps/${s}${a}.mp3`;
  };

  const play = useCallback(
    (surahId: number, ayahNumber: number) => {
      const isSame =
        currentlyPlaying?.surahId === surahId &&
        currentlyPlaying?.ayahNumber === ayahNumber;

      if (isSame && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        dispatch(setPlayingAyah(null));
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }

      const audio = new Audio(buildUrl(surahId, ayahNumber));
      audioRef.current = audio;
      setLoading(true);

      audio.addEventListener("canplay", () => setLoading(false));
      audio.addEventListener("ended", () => {
        dispatch(setPlayingAyah(null));
        setLoading(false);
      });
      audio.addEventListener("error", () => {
        dispatch(setPlayingAyah(null));
        setLoading(false);
      });

      audio.play().then(() => {
        dispatch(setPlayingAyah({ surahId, ayahNumber }));
      }).catch(() => {
        dispatch(setPlayingAyah(null));
        setLoading(false);
      });
    },
    [currentlyPlaying, dispatch]
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
    dispatch(setPlayingAyah(null));
    setLoading(false);
  }, [dispatch]);

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const isPlaying = (surahId: number, ayahNumber: number) =>
    currentlyPlaying?.surahId === surahId &&
    currentlyPlaying?.ayahNumber === ayahNumber;

  return { play, stop, isPlaying, loading };
}
