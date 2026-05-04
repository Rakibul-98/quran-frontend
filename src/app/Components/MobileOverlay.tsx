"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/useAppRedux";
import { closeMobileOverlay } from "@/app/redux/slices/uiSlice";

export function MobileOverlay() {
  const dispatch = useAppDispatch();
  const { mobileOverlayFor } = useAppSelector((s) => s.ui);

  if (!mobileOverlayFor) return null;

  return (
    <div
      className="mobile-overlay"
      style={{ opacity: mobileOverlayFor ? 1 : 0, pointerEvents: mobileOverlayFor ? "all" : "none" }}
      onClick={() => dispatch(closeMobileOverlay())}
    />
  );
}
