"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Clapperboard, Moon, Sun, ScanLine, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
export const Navbar = () => {
  const path = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-black tracking-tight"
        >
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Clapperboard size={22} />
          </span>
          <span>Cine<span className="text-accent-ink">Seat</span></span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/"
            className={`hidden text-sm sm:block ${path === "/" ? "text-accent-ink" : "text-muted-foreground"}`}
          >
            Now showing
          </Link>
          <Button variant="ghost" asChild>
            <Link href="/tickets" aria-label="My tickets" aria-current={path === "/tickets" ? "page" : undefined} className={path === "/tickets" ? "bg-accent text-accent-ink" : undefined}>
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
};
