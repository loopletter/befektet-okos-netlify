import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function compoundData(monthly: number, years: number, rate: number) {
  const data = [];
  let balance = 0;
  for (let y = 0; y <= years; y++) {
    for (let m = 0; m < 12 && y > 0; m++) {
      balance = (balance + monthly) * (1 + rate / 12);
    }
    data.push({
      year: `${y}. év`,
      value: Math.round(balance),
      contributions: y * 12 * monthly,
    });
  }
  return data;
}

export function Hero() {
  const data = compoundData(50000, 30, 0.07);
  const final = data[data.length - 1];
  return (
    <section className="relative overflow-hidden gradient-hero">
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-accent/20 blur-3xl" />
      </div>
      <div className="container-page py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> 2026-os frissítés · ETF + TBSZ
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-balance">
            Így kezdj <span className="text-primary">befektetni</span> 2026-ban
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl text-balance">
            Lépésről lépésre útmutató magyar kezdőknek: válassz brókert, nyiss TBSZ-t, építs
            globális ETF portfóliót és spórolj akár <strong className="text-foreground">millió forintokat</strong> adón.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-elevated">
              <a href="#brokerek">
                Bróker választás <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#kalkulatorok">Próbáld ki a kalkulátorokat</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Független elemzés</span>
            <span className="inline-flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> 50.000+ olvasó / hó</span>
            <span className="inline-flex items-center gap-2">⭐ 4.9 / 5 értékelés</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-3xl bg-card shadow-elevated border border-border p-6">
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Élő szimuláció</div>
                <div className="font-display font-bold text-lg mt-1">Havi 50.000 Ft · 30 év · 7%</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Várható érték</div>
                <div className="text-2xl font-bold text-primary">
                  {(final.value / 1_000_000).toFixed(1)} M Ft
                </div>
              </div>
            </div>
            <div className="h-64 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} interval={4} />
                  <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false}
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
                  <Tooltip
                    contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }}
                    formatter={(v: number) => [`${(v / 1_000_000).toFixed(2)} M Ft`, "Érték"]}
                  />
                  <Area type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#heroGrad)" animationDuration={1800} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              <Stat label="Befizetés" value={`${(final.contributions / 1_000_000).toFixed(1)} M`} />
              <Stat label="Profit" value={`${((final.value - final.contributions) / 1_000_000).toFixed(1)} M`} accent />
              <Stat label="Megtérülés" value={`${Math.round((final.value / final.contributions) * 100 - 100)}%`} />
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 rounded-2xl bg-primary text-primary-foreground px-4 py-3 shadow-elevated text-xs font-semibold rotate-2">
            TBSZ-szel akár adómentes 💎
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
      <div className={`text-base font-bold ${accent ? "text-success" : "text-foreground"}`}>{value} Ft</div>
    </div>
  );
}
