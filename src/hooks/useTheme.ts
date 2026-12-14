"use client";

import { useContext } from "react";
import { ThemeContext } from "@/components/providers/AppProviders";

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme deve ser utilizado dentro de AppProviders.");
  }
  return ctx;
}
