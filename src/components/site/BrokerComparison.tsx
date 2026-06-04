import { motion } from "framer-motion";
import { Check, X, Info, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip as UITooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Broker = {
  name: string;
  rating: number;
  badge?: string;
  bestFor: string;
  regulation: string;
  etfFee: string;
  tbszFee: string;
  fxFee: string;
  inactivityFee: string;
  navReporting: string;
  pros: string[];
  cons: string[];
  costSummary: string;
  cta: string;
  url: string;
};

const brokers: Broker[] = [
  {
    name: "Lightyear",
    rating: 4.7,
    badge: "Legjobb kezdőknek",
    bestFor: "Egyszerű ETF vásárlás kezdőknek",
    regulation: "FCA (UK) + EE pénzügyi felügyelet",
    etfFee: "0 Ft jutalék",
    tbszFee: "Nem támogatott natív TBSZ – manuális NAV jelentés",
    fxFee: "0,35% deviza váltás",
    inactivityFee: "Nincs",
    navReporting: "Kötelező – havi NAV jelentés saját kezűleg",
    pros: ["Magyar nyelvű felület", "0 jutalék az ETF-eken", "Kamat a készpénzre", "Egyszerű app"],
    cons: ["Nincs natív TBSZ", "Kevesebb ETF mint IBKR-nál", "NAV jelentés saját feladat"],
    costSummary: "~0,35% / év FX + 0 jutalék",
    cta: "Lightyear megnyitása",
    url: "#",
  },
  {
    name: "XTB",
    rating: 4.6,
    bestFor: "Magyar nyelvű támogatás, sok ETF",
    regulation: "KNF (PL) + MNB bejegyzés",
    etfFee: "0 jutalék 100.000 EUR / hó forgalomig",
    tbszFee: "Nem támogatott natív TBSZ – manuális NAV jelentés",
    fxFee: "0,5% deviza váltás",
    inactivityFee: "10 EUR / hó 1 év inaktivitás után",
    navReporting: "Kötelező – havi NAV jelentés saját kezűleg",
    pros: ["Magyar ügyfélszolgálat", "0 jutalék ETF-en", "Sok ETF elérhető", "Stabil platform"],
    cons: ["Magasabb FX díj", "Inaktivitási díj", "Nincs natív TBSZ"],
    costSummary: "~0,5% / év FX + 0 jutalék",
    cta: "XTB megnyitása",
    url: "#",
  },
  {
    name: "Interactive Brokers",
    rating: 4.8,
    badge: "Legjobb profiknak",
    bestFor: "Komoly hosszú távú portfólió, legtöbb ETF",
    regulation: "SEC, FCA, CBI – Tier-1",
    etfFee: "0,05% (min. 1,25 EUR / ügylet)",
    tbszFee: "Nem támogatott natív TBSZ – manuális NAV jelentés",
    fxFee: "0,002% (~1–2 USD min)",
    inactivityFee: "Nincs (megszűnt)",
    navReporting: "Kötelező – éves vagyonkimutatás + NAV jelentés",
    pros: ["Legolcsóbb FX", "Több ezer ETF", "Tier-1 szabályozás", "Profi platform"],
    cons: ["Bonyolultabb interfész", "Magyar fordítás hiányos", "Kezdőknek meredek"],
    costSummary: "~0,01% / év FX + min. jutalék",
    cta: "IBKR megnyitása",
    url: "#",
  },
];

export function BrokerComparison() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="grid gap-6 md:grid-cols-3 items-stretch">
        {brokers.map((b, i) => (
          <motion.article
            key={b.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative flex flex-col h-full rounded-3xl border border-border bg-card shadow-card hover:shadow-elevated transition-shadow overflow-hidden"
          >
            {b.badge && (
              <div className="absolute top-4 right-4 inline-flex items-center rounded-full gradient-primary text-primary-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-card">
                {b.badge}
              </div>
            )}
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft font-display font-bold text-primary text-lg">
                  {b.name[0]}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg leading-none">{b.name}</h3>
                  <div className="flex items-center gap-1 mt-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`h-3.5 w-3.5 ${idx < Math.round(b.rating) ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
                    ))}
                    <span className="text-xs font-semibold text-muted-foreground ml-1">{b.rating}</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground"><strong className="text-foreground">Legjobb erre:</strong> {b.bestFor}</p>
            </div>

            <dl className="p-6 grid gap-3 text-sm border-b border-border">
              <Row label="ETF jutalék" value={b.etfFee} />
              <Row label="TBSZ támogatás" value={b.tbszFee} />
              <Row label="Deviza váltás" value={b.fxFee} />
              <Row label="Inaktivitási díj" value={b.inactivityFee} />
              <Row
                label="NAV bejelentés"
                value={b.navReporting}
                tooltip="Külföldi brókernél a NAV felé be kell jelenteni a számlát és a hozamokat. Ez minden bróker esetén kötelező magyar adóügyi illetőség mellett."
              />
              <Row label="Szabályozás" value={b.regulation} />
            </dl>

            <div className="p-6 grid gap-3 text-sm flex-1">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-success mb-2">Előnyök</div>
                <ul className="space-y-1.5">
                  {b.pros.map((p) => (
                    <li key={p} className="flex gap-2"><Check className="h-4 w-4 text-success mt-0.5 shrink-0" /><span>{p}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-destructive mb-2">Hátrányok</div>
                <ul className="space-y-1.5">
                  {b.cons.map((p) => (
                    <li key={p} className="flex gap-2"><X className="h-4 w-4 text-destructive mt-0.5 shrink-0" /><span>{p}</span></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 border-t border-border bg-secondary/30 mt-auto">
              <div className="text-xs text-muted-foreground mb-1">Összköltség becslés</div>
              <div className="font-display font-bold text-foreground mb-3">{b.costSummary}</div>
              <Button asChild className="w-full">
                <a href={b.url} target="_blank" rel="noopener">
                  {b.cta} <ExternalLink className="ml-1 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </motion.article>
        ))}
      </div>
    </TooltipProvider>
  );
}

function Row({ label, value, tooltip }: { label: string; value: string; tooltip?: string }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3">
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
        {label}
        {tooltip && (
          <UITooltip>
            <TooltipTrigger asChild>
              <button type="button" aria-label="info"><Info className="h-3 w-3" /></button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs text-xs">{tooltip}</TooltipContent>
          </UITooltip>
        )}
      </dt>
      <dd className="text-sm text-foreground">{value}</dd>
    </div>
  );
}
