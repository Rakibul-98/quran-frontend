"use client";

import { useState, useEffect } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useSearchAyahsQuery } from "@/app/redux/api/quranApi";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppRedux";
import { setActiveSurah, setSearchQuery } from "@/app/redux/slices/uiSlice";

export function SearchView() {
  const dispatch = useAppDispatch();
  const storeQuery = useAppSelector((s) => s.ui.searchQuery);
  const { arabicFontSize, translationFontSize } = useAppSelector((s) => s.font);

  const [localQ, setLocalQ] = useState(storeQuery);
  const [page, setPage] = useState(1);
  const [debouncedQ, setDebouncedQ] = useState(storeQuery);

  // Debounce
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQ(localQ);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [localQ]);

  const { data, isLoading, isFetching } = useSearchAyahsQuery(
    { q: debouncedQ, page, limit: 20 },
    { skip: debouncedQ.trim().length < 2 }
  );

  const goToSurah = (surahId: number) => {
    dispatch(setActiveSurah(surahId));
    dispatch(setSearchQuery(""));
  };

  return (
    <div style={{ flex: 1, maxWidth: 800, margin: "0 auto", width: "100%", padding: "0 16px" }}>
      {/* Search input */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "var(--bg-primary)",
          padding: "16px 0",
          zIndex: 10,
          borderBottom: "1px solid var(--border-light)",
          marginBottom: 0,
        }}
      >
        <div style={{ position: "relative" }}>
          <Search
            size={16}
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            className="search-input rounded-full"
            style={{ paddingLeft: 42, fontSize: 16 }}
            placeholder="Search Arabic or English translation…"
            value={localQ}
            onChange={(e) => setLocalQ(e.target.value)}
            autoFocus
          />

          <button
            className="icon-btn"
            style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)" }}
            onClick={() => { setLocalQ(""); dispatch(setSearchQuery("")); }}
          >
            <X size={14} />
          </button>

        </div>

        {data && (
          <p
            style={{
              fontSize: 12,
              color: "var(--text-muted)",

              marginTop: 8,
            }}
          >
            {data.meta.total} results for &ldquo;{debouncedQ}&rdquo;
          </p>
        )}
      </div>

      {/* Empty state */}
      {debouncedQ.trim().length < 2 && (
        <div
          style={{
            textAlign: "center",
            padding: "64px 0",
            color: "var(--text-muted)",
          }}
        >
          <Search size={32} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
          <p>Type at least 2 characters to search</p>
        </div>
      )}

      {/* Loading */}
      {(isLoading || isFetching) && debouncedQ.trim().length >= 2 && (
        <div style={{ display: "flex", justifyContent: "center", padding: 32 }}>
          <div className="spinner" />
        </div>
      )}

      {/* Results */}
      {data?.data.map((ayah) => (
        <div
          key={ayah.id}
          className="ayah-card fade-in"
          style={{ borderLeft: "2px solid var(--border-light)" }}
        >
          {/* Meta */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: 11,

                color: "var(--accent)",
              }}
            >
              {ayah.surah?.nameEnglish} · {ayah.surahId}:{ayah.ayahNumber}
            </span>

            <button
              className="icon-btn"
              style={{ fontSize: 12, gap: 4, width: "auto", padding: "0 8px" }}
              onClick={() => goToSurah(ayah.surahId)}
              title="Go to surah"
            >
              <span style={{ fontSize: 11 }}>Open</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Arabic */}
          <p
            className="arabic-text font-amiri"
            style={{ fontSize: arabicFontSize * 0.85, marginBottom: 10 }}
          >
            {ayah.arabicText}
          </p>

          {/* Translation with highlight */}
          <p
            style={{
              fontSize: translationFontSize,
              color: "var(--text-secondary)",
              fontStyle: "italic",
              lineHeight: 1.7,
            }}
            dangerouslySetInnerHTML={{
              __html: ayah.translationEn.replace(
                new RegExp(`(${debouncedQ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"),
                '<mark style="background:rgba(212,175,112,0.25);color:var(--accent);border-radius:2px;padding:0 2px">$1</mark>'
              ),
            }}
          />
        </div>
      ))}

      {/* Pagination */}
      {data && data.meta.total > data.meta.limit && (
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            padding: "24px 0",
          }}
        >
          <button
            className="icon-btn"
            style={{ width: "auto", padding: "0 16px", fontSize: 13 }}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 12,
              color: "var(--text-muted)",

            }}
          >
            {page} / {Math.ceil(data.meta.total / data.meta.limit)}
          </span>
          <button
            className="icon-btn"
            style={{ width: "auto", padding: "0 16px", fontSize: 13 }}
            disabled={page >= Math.ceil(data.meta.total / data.meta.limit)}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      )}

      <div style={{ height: 80 }} />
    </div>
  );
}
