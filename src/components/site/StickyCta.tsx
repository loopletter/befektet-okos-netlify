import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";

export function StickyCta() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show || closed) return null;
  return (
    <div className="fixed bottom-4 inset-x-4 md:inset-x-auto md:right-6 md:bottom-6 z-40 animate-fade-in">
      <div className="rounded-2xl gradient-primary text-primary-foreground shadow-elevated p-4 pr-3 flex items-center gap-3 max-w-md md:w-[420px] mx-auto">
        <div className="flex-1">
          <div className="text-sm font-bold">Készen állsz az első befektetésre?</div>
          <div className="text-xs text-primary-foreground/80">Hasonlítsd össze a 3 legjobb brókert</div>
        </div>
        <a href="#brokerek" className="inline-flex items-center gap-1 rounded-xl bg-white text-primary font-semibold text-sm px-3 py-2 hover:bg-white/90">
          Tovább <ArrowRight className="h-3.5 w-3.5" />
        </a>
        <button onClick={() => setClosed(true)} className="p-1 rounded-md hover:bg-white/10" aria-label="Bezárás">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
