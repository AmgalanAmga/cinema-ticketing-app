"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, ScanLine, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
export const Navbar = () => {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-black tracking-tight"
        >
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Clapperboard size={22} />
          </span>
          <span>
            Cine<span className="text-accent-ink">Seat</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/"
            className={`hidden text-sm sm:block ${path === "/" ? "text-accent-ink" : "text-muted-foreground"}`}
          >
            Now showing
          </Link>
          <Button variant="ghost" asChild>
            <Link
              href="/tickets"
              className={
                path === "/tickets" ? "bg-accent text-accent-ink" : undefined
              }
            >
              <Ticket size={17} />
              <span className="sr-only sm:not-sr-only">My tickets</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/scan">
              <ScanLine />
              <span className="sr-only">Scan a ticket</span>
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};
