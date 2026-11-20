import type { Metadata } from "next";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "CineSeat — Make it a movie night",
    template: "%s | CineSeat",
  },
  description:
    "The big screen. Your perfect seat. Discover movies and reserve your next cinema experience.",
};
type RootLayoutType = {
  children: React.ReactNode;
};

const RootLayout = ({
  children,
}: RootLayoutType) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-screen bg-background font-sans text-foreground antialiased"
      >
        <Providers>
          <Navbar />
          <main id="main-content">{children}</main>
          <footer className="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t px-6 py-8 text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} CineSeat. Made for the big screen.
            </p>
            <p>Ulaanbaatar · Three halls. Endless stories.</p>
            <p>Movie data by TMDB. Not endorsed by TMDB.</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
