"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/useAppRedux";
import {
  setArabicFont,
  setArabicFontSize,
  setTranslationFontSize,
} from "@/app/redux/slices/fontSlice";
import type { ArabicFont } from "@/lib/types";

const FONTS: { label: string; value: ArabicFont; preview: string }[] = [
  { label: "Amiri", value: "Amiri", preview: "أَمِيرِي" },
  { label: "Scheherazade New", value: "Scheherazade New", preview: "شَهْرَزَاد" },
  { label: "Lateef", value: "Lateef", preview: "لَطِيف" },
  { label: "Noto Naskh Arabic", value: "Noto Naskh Arabic", preview: "نَسْخ" },
];

export function SettingsPanel() {
  const dispatch = useAppDispatch();
  const { settingsPanelOpen } = useAppSelector((s) => s.ui);
  const { arabicFont, arabicFontSize, translationFontSize } = useAppSelector(
    (s) => s.font
  );

  return (
    <div className="border-l border-(--border) overflow-y-scroll">
      <aside
        className={`settings-panel overflow-y-scroll  ${settingsPanelOpen ? "mobile-open" : ""}`}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid var(--border-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{

              fontSize: 15,
              fontWeight: "Bold",
              color: "var(--accent)",
            }}
          >
            Font Settings
          </span>
        </div>

        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 28 }}>
          <section>
            <p
              style={{
                fontSize: 15,
                fontWeight: 500,
                marginBottom: 12,
              }}
            >
              Arabic Font
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {FONTS.map((font) => (
                <button
                  key={font.value}
                  onClick={() => dispatch(setArabicFont(font.value))}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 8,
                    border: `1px solid ${arabicFont === font.value
                      ? "var(--accent-dim)"
                      : "var(--border)"
                      }`,
                    background:
                      arabicFont === font.value
                        ? "var(--accent-glow)"
                        : "var(--bg-elevated)",
                    color: arabicFont === font.value
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    width: "100%",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: 12 }}>{font.label}</span>
                  <span
                    style={{
                      fontFamily: `"${font.value}", serif`,
                      fontSize: 18,
                      direction: "rtl",
                    }}
                  >
                    {font.preview}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Arabic Font Size */}
          <section>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                }}
              >
                Arabic Font Size
              </p>
              <span
                style={{
                  fontSize: 11,

                  color: "var(--accent)",
                }}
              >
                {arabicFontSize}
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={60}
              value={arabicFontSize}
              onChange={(e) => dispatch(setArabicFontSize(Number(e.target.value)))}
            />
            {/* Preview */}
            <p
              style={{
                fontFamily: `"${arabicFont}", serif`,
                fontSize: arabicFontSize * 0.6,
                direction: "rtl",
                textAlign: "right",
                color: "var(--text-secondary)",
                marginTop: 12,
                lineHeight: 1.8,
                borderTop: "1px solid var(--border-light)",
                paddingTop: 12,
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </section>

          {/* Translation Font Size */}
          <section>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                Translation Font Size
              </p>
              <span
                style={{
                  fontSize: 11,

                  color: "var(--accent)",
                }}
              >
                {translationFontSize}
              </span>
            </div>
            <input
              type="range"
              min={12}
              max={24}
              value={translationFontSize}
              onChange={(e) =>
                dispatch(setTranslationFontSize(Number(e.target.value)))
              }
            />
            {/* Preview */}
            <p
              style={{
                fontSize: translationFontSize,
                color: "var(--text-secondary)",
                marginTop: 12,
                borderTop: "1px solid var(--border-light)",
                paddingTop: 12,
                lineHeight: 1.7,
              }}
            >
              In the name of Allah, the Entirely Merciful…
            </p>
          </section>

          {/* Audio info */}
          <section
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 14,
            }}
          >
            <p
              style={{
                fontSize: 11,

                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                marginBottom: 6,
              }}
            >
              RECITER
            </p>
            <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Mishary Rashid Al-Afasy
            </p>
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
              128 kbps · EveryAyah CDN
            </p>
          </section>
        </div>
      </aside>
    </div>
  );
}
