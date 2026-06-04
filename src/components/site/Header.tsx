import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Főoldal" },
  { to: "/brokerek", label: "Brókerek" },
  { to: "/kalkulatorok", label: "Kalkulátorok" },
  { to: "/etf-utmutato", label: "ETF útmutató" },
  { to: "/tbsz", label: "TBSZ" },
  { to: "/blog", label: "Blog" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-card">
            <TrendingUp className="h-5 w-5" />
          </span>
          ETF<span className="text-primary">Kompasz</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md transition-colors"
              activeProps={{ className: "text-foreground bg-secondary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <a href="#newsletter">Hírlevél</a>
          </Button>
          <Button asChild size="sm" className="shadow-card">
            <a href="#brokerek">Bróker választás</a>
          </Button>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-md hover:bg-secondary"
          aria-label="Menü"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <div className="container-page py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-md hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Button asChild className="mt-2">
              <a href="#brokerek" onClick={() => setOpen(false)}>Bróker választás</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
