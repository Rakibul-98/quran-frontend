"use client";

import { IconSidebar } from "./Components/IconSidebar";
import { SurahSidebar } from "./Components/SurahSidebar";
import { SurahReader } from "./Components/SurahReader";
import { SearchView } from "./Components/SearchView";
import { SettingsPanel } from "./Components/SettingsPanel";
import { MainHeader } from "./Components/MainHeader";
import { MobileOverlay } from "./Components/MobileOverlay";
import { useAppSelector } from "@/hooks/useAppRedux";

export default function Home() {
  const { activeView, mobileOverlayFor } = useAppSelector(
    (s) => s.ui
  );


  return (
    <div className="app-shell">
      <IconSidebar />
      <main className="main-content">
        {mobileOverlayFor === "sidebar" && <MobileOverlay />}
        {mobileOverlayFor === "settings" && <MobileOverlay />}

        <MainHeader />

        <div style={{ flex: 1, overflowY: "auto", display: "flex" }}>
          <SurahSidebar />
          {activeView === "reader" ? (
            <div className="" style={{ flex: 1 }}>
              <SurahReader />
            </div>
          ) : (
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <SearchView />
            </div>
          )}
          <SettingsPanel />
        </div>
      </main>
    </div>
  );
}
