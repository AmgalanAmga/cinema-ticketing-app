"use client";

import { cn } from "@/utils";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Clapperboard, ScanLine } from "lucide-react";

export const Navbar = () => {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Clapperboard size={22} />
          </span>
          <span>
            Box{" "}<span className="text-primary dark:text-stone-200">Office</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <Link href="/" className={cn("hidden text-sm sm:block", path === "/" ? "text-primary dark:text-stone-200" : "text-muted-foreground")}>
            Now showing
          </Link>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/scan">
              <ScanLine />
            </Link>
          </Button>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};
