"use client";

import { cn } from "@/lib/utils";
import type { ThemeProviderProps } from "next-themes";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

export const ModeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Animate rotation on theme change
  useEffect(() => {
    if (!mounted) return;
    setIsDark(resolvedTheme === "dark");
  }, [resolvedTheme, mounted]);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="extend-touch-target size-8"
      onClick={toggleTheme}
      title="Toggle theme"
    >
      <svg
        className={cn(
          "size-5 text-current transform transition-transform duration-300 ease-in-out rotate-0",
          {
            "rotate-180": isDark,
          }
        )}
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 21.25V2.75M12 21.25C17.1086 21.25 21.25 17.1081 21.25 11.9995C21.25 6.89088 17.1086 2.75 12 2.75M12 21.25C6.89137 21.25 2.75 17.1081 2.75 11.9995C2.75 6.89088 6.89137 2.75 12 2.75M10 4.25V3.75M10 8.25V7.75M10 12.25V11.75M10 16.25V15.75M10 20.25V19.75M8 14.25V13.75M8 18.25V17.75M8 10.25V9.75M8 6.25V5.75M6 8.25V7.75M6 12.25V11.75M6 16.25V15.75M4 14.25V13.75M4 10.25V9.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Button>
  );
};
