"use client";

import type { PropsWithChildren } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";

export const ThemeProvider = ({ children }: PropsWithChildren) => (
  <NextThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    {children}
  </NextThemeProvider>
);
