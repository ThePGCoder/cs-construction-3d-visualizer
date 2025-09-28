// components/Provider.tsx
"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import React, { useState, useMemo, createContext } from "react";

// Import specific color palettes
import { blue, pink } from "@mui/material/colors";
import { getContrastRatio } from "@mui/system"; // Keep getContrastRatio for contrastText

// 1. Create a Context for the theme mode
interface ThemeModeContextType {
  toggleColorMode: () => void;
  mode: "light" | "dark";
}
export const ThemeModeContext = createContext<ThemeModeContextType | undefined>(
  undefined
);

// --- Define your Light Theme ---
const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: blue[600], // A darker blue for light mode primary
      light: blue[300], // Lighter blue for hover/lighter elements
      dark: blue[700], // Even darker blue for active/stronger emphasis
      contrastText: getContrastRatio(blue[700], "#fff") > 4.5 ? "#fff" : "#000",
    },
    secondary: {
      main: pink.A400, // Vibrant pink/red
      light: pink.A200,
      dark: pink.A700,
      contrastText: getContrastRatio(pink.A400, "#fff") > 4.5 ? "#fff" : "#000",
    },
    background: {
      default: "#ffffff", // Pure white background
      paper: "#ffffff", // White for cards, drawers etc.
    },
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
    },
  },
  typography: {
    fontFamily: "var(--font-poppins), sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
});

// --- Define your Dark Theme ---
const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: blue[300], // A lighter blue for dark mode primary (common for accents)
      light: blue[100], // Even lighter blue for highlights in dark mode
      dark: blue[400], // A bit stronger blue for emphasis
      contrastText: getContrastRatio(blue[300], "#fff") > 4.5 ? "#fff" : "#000",
    },
    secondary: {
      main: pink.A400, // Keep secondary consistent
      light: pink.A200,
      dark: pink.A700,
      contrastText: getContrastRatio(pink.A400, "#fff") > 4.5 ? "#fff" : "#000",
    },
    background: {
      default: "#121212", // Your desired deep dark background
      paper: "#181818", // Your desired even darker background for paper elements
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
    },
  },
  typography: {
    fontFamily: "var(--font-poppins), sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
});

const Provider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<"light" | "dark">("light");

  const toggleColorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
        const styleEl = document.createElement("style");
        const cssText = document.createTextNode(
          "html * { transition: background-color 0.2s ease-out!important; }"
        );
        styleEl.appendChild(cssText);
        document.head.appendChild(styleEl);
        setTimeout(() => {
          document.head.removeChild(styleEl);
        }, 300);
      },
      mode,
    }),
    [mode]
  );

  const currentTheme = useMemo(
    () => (mode === "light" ? lightTheme : darkTheme),
    [mode]
  );

  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeModeContext.Provider value={toggleColorMode}>
        <ThemeProvider theme={currentTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ThemeModeContext.Provider>
    </AppRouterCacheProvider>
  );
};

export default Provider;
