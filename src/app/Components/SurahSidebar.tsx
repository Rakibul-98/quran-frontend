"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useGetSurahsQuery } from "@/app/redux/api/quranApi";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppRedux";
import { setActiveSurah, setSurahSidebarOpen } from "@/app/redux/slices/uiSlice";
import SidebarTab from "./SidebarTab";
import Logo from "./Logo";

export function SurahSidebar() {
  const dispatch = useAppDispatch();
  const { surahSidebarOpen, activeSurahId } = useAppSelector((s) => s.ui);
  const [filter, setFilter] = useState("");

  const { data: surahs } = useGetSurahsQuery();

  const filtered = surahs?.filter(
    (s) =>
      s.nameEnglish.toLowerCase().includes(filter.toLowerCase()) ||
      s.nameArabic.includes(filter) ||
      String(s.id).includes(filter)
  );

  const handleSelect = (id: number) => {
    dispatch(setActiveSurah(id));
  };

  return (
    <aside
      className={`surah-sidebar py-5! lg:py-6! ${surahSidebarOpen ? "mobile-open" : ""}`}
      id="surah-sidebar"
    >
      <div className="lg:hidden relative px-6! flex gap-2 items-center mb-8!">
        <Logo />
        <div>
          <h3 className="text-xl font-bold" style={{ margin: 0, color: "var(--text-primary)" }}>
            Quran Mazid
          </h3>
          <p className="text-[10px] -mt-1!" style={{ color: "var(--text-secondary)" }}>
            Read, Study, and Learn The Quran
          </p>
        </div>
        <button
          className="absolute top-1 right-5 cursor-pointer text-(--text-muted) hover:text-(--text-primary)"
          onClick={() => dispatch(setSurahSidebarOpen(false))}
        >
          <X size={20} />
        </button>
      </div>
      <SidebarTab />
      {/* Header */}
      <div className="px-6!"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          margin: "16px 0",
        }}
      >
        <div style={{ position: "relative", flex: 1 }}>
          <Search
            size={16}
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            className="search-input rounded-full"
            placeholder="Search Surah"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>


      {/* List */}
      <div className=" px-6! space-y-2!" style={{ overflowY: "auto", flex: 1 }}>

        {filtered?.map((surah) => (
          <div
            key={surah.id}
            className={`surah-item border  ${activeSurahId === surah.id ? "active border-[#427f38]" : " border-(--border-light)"}`}
            onClick={() => handleSelect(surah.id)}
          >
            <div className="surah-number">
              <span>{surah.id}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {surah.nameEnglish}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--text-muted)",
                  marginTop: 1,
                }}
              >
                {surah.nameTranslation}
              </div>
            </div>
            <div
              className="hidden lg:block"
              style={{
                color:
                  activeSurahId === surah.id
                    ? "var(--accent)"
                    : "var(--text-secondary)",
                flexShrink: 0,
              }}
            >
              {surah.nameArabic}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
