// Footer uses plain anchors to keep link "to" strings flexible across dynamic routes.
import { TrendingUp, Shield, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-primary-foreground">
              <TrendingUp className="h-5 w-5" />
            </span>
            ETFKompasz
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Független, magyar nyelvű ETF és TBSZ útmutató kezdő befektetőknek.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5" /> Oktatási tartalom – nem befektetési tanácsadás.
          </div>
        </div>
        <FooterCol title="ETF">
          <FLink to="/etf-utmutato">ETF útmutató</FLink>
          <FLink to="/blog/vwce-vs-iwda">VWCE vs IWDA</FLink>
          <FLink to="/blog/acc-vs-dist">Acc vs Dist ETF</FLink>
          <FLink to="/blog/ucits-etf">UCITS ETF</FLink>
          <FLink to="/blog/etf-kockazatok">ETF kockázatok</FLink>
        </FooterCol>
        <FooterCol title="TBSZ & Brókerek">
          <FLink to="/tbsz">TBSZ útmutató</FLink>
          <FLink to="/brokerek">Bróker összehasonlítás</FLink>
          <FLink to="/blog/lightyear-velemeny">Lightyear vélemény</FLink>
          <FLink to="/blog/xtb-velemeny">XTB vélemény</FLink>
          <FLink to="/blog/ibkr-tbsz">IBKR TBSZ</FLink>
        </FooterCol>
        <FooterCol title="Eszközök">
          <FLink to="/kalkulatorok">Kalkulátorok</FLink>
          <FLink to="/kalkulatorok#kamatos-kamat">Kamatos kamat</FLink>
          <FLink to="/kalkulatorok#tbsz">TBSZ adó kalkulátor</FLink>
          <FLink to="/kalkulatorok#fire">FIRE kalkulátor</FLink>
          <a href="#newsletter" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
            <Mail className="h-3.5 w-3.5" /> Hírlevél
          </a>
        </FooterCol>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-6 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} ETFKompasz. Minden jog fenntartva.</span>
          <span>Készült Magyarországon · v2026</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-3">{title}</h4>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}
function FLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={to} className="text-sm text-muted-foreground hover:text-foreground">{children}</a>
    </li>
  );
}
