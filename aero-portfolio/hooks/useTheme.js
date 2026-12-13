"use client";

import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";

// Small custom hook so components can write: const { theme, toggleTheme } = useTheme();
export default function useTheme() {
  return useContext(ThemeContext);
}
