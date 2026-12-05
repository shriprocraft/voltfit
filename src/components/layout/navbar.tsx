"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { links, navLinks, site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const line = window.innerHeight * 0.35;
      let current = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-3">
        <a href="#home"><Logo /></a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "location" : undefined}
              className={cn(
                "relative py-1 text-[13px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-primary after:transition-transform hover:text-white hover:after:scale-x-100",
                active === l.id ? "text-white after:scale-x-100" : "text-muted after:scale-x-0",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
            <a href={links.tel}><Phone /> Call</a>
          </Button>
          <Button asChild size="sm">
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Join Now</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="cursor-pointer rounded-md p-2 text-white hover:text-primary lg:hidden" aria-label="Open menu">
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent
              onCloseAutoFocus={(e) => {
                // Scroll only after the dialog has released its scroll lock.
                const id = pending.current;
                if (!id) return;
                e.preventDefault();
                pending.current = null;
                requestAnimationFrame(() => {
                  history.pushState(null, "", `#${id}`);
                  document.getElementById(id)?.scrollIntoView();
                });
              }}
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Mobile" className="mt-8 flex flex-col">
                {navLinks.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      pending.current = l.id;
                      setOpen(false);
                    }}
                    className={cn(
                      "border-b border-border py-4 font-display text-xl font-bold uppercase transition-colors hover:text-primary",
                      active === l.id ? "text-primary" : "text-white",
                    )}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8 grid gap-3">
                <Button asChild size="lg">
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Join Now</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={links.tel}><Phone /> {site.phoneDisplay}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
