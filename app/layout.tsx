import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/providers/Providers";
import { Navbar } from "@/components/navigation/Navbar";

export const metadata: Metadata = {
  title: { default: "Box Office — Make it a movie night", template: "%s | Box Office" },
  description: "The big screen. Your perfect seat. Discover movies and reserve your next cinema experience.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <Providers>
          <Navbar />

          <main id="main-content">{children}</main>

          <footer className="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t px-6 py-8 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Box Office. Made for the big screen.</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
