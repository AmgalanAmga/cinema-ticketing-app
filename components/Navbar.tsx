"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Clapperboard, Moon, Sun, ScanLine, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
export function Navbar() {
  const path = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-black tracking-tight"
        >
          <span className="rounded-lg bg-red-600 p-2 text-white">
            <Clapperboard size={22} />
          </span>
          Cine<span className="text-red-500">Seat</span>
          <span className="ml-3 hidden text-[10px] font-medium uppercase tracking-[.22em] text-muted-foreground lg:block">
            Make it a movie night
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/"
            className={`hidden text-sm sm:block ${path === "/" ? "text-red-500" : "text-muted-foreground"}`}
          >
            Now showing
          </Link>
          <Button variant="ghost" asChild>
            <Link href="/tickets">
              <Ticket size={17} />
              <span className="hidden sm:inline">My tickets</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/scan" aria-label="Scan a ticket">
              <ScanLine />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle light and dark theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
