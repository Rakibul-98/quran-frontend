"use client";

import { Heart, Menu, Moon, Search, Settings, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppRedux";
import { useGetSurahsQuery } from "@/app/redux/api/quranApi";
import { setActiveView, toggleSettingsPanel, toggleSurahSidebar, toggleTheme } from "@/app/redux/slices/uiSlice";

export function MainHeader() {
  const dispatch = useAppDispatch();
  const { activeSurahId, activeView, theme, settingsPanelOpen } = useAppSelector((s) => s.ui);
  const { data: surahs } = useGetSurahsQuery();
  const activeSurah = surahs?.find((s) => s.id === activeSurahId);

  const openSearch = () => {
    dispatch(setActiveView("search"));
  };

  if (activeView !== "reader" && activeView !== "search") return null;
  if (!activeSurah) return null;

  return (
    <header
      style={{
        borderBottom: "1px solid var(--border)",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        position: "sticky",
        top: 0,
        zIndex: 10,
        backgroundColor: "var(--bg-primary)",
      }}
    >
      {/* Left Section */}
      <div className="flex gap-3 items-center">
        {/* Toggle surah list */}
        <button
          className={`icon-btn lg:hidden!`}
          title="Toggle surah list"
          onClick={() => dispatch(toggleSurahSidebar())}
        >
          <Menu size={18} />
        </button>
        <div>
          <h3 className=" md:text-xl font-bold" style={{ margin: 0, color: "var(--text-primary)" }}>
            Quran Mazid
          </h3>
          <p className="hidden md:block text-[10px] -mt-1!" style={{ color: "var(--text-secondary)" }}>
            Read, Study, and Learn The Quran
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex gap-5!">
        <div>
          {activeView !== "search" && (
            <button
              onClick={openSearch}
              className="icon-btn"
              title="Search"
            >
              <Search size={18} />
            </button>
          )}
        </div>
        <button
          className="icon-btn"
          title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={() => dispatch(toggleTheme())}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          className={`icon-btn xl:hidden! ${settingsPanelOpen ? "active" : ""}`}
          title="Display settings"
          onClick={() => dispatch(toggleSettingsPanel())}
        >
          <Settings size={18} />
        </button>
        <button className="hidden lg:flex items-center gap-2 bg-[#428038] text-sm font-medium whitespace-nowrap text-white px-4! py-1.5! rounded-full" title="Support the project ">
          Support Us
          <Heart size={16} />
        </button>
      </div>
    </header>
  );
}