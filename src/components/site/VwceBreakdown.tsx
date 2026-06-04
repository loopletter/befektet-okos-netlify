import { motion } from "framer-motion";
import { useState } from "react";

const regions = [
  { key: "us", name: "USA", weight: 62, color: "var(--color-chart-1)", desc: "Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta…" },
  { key: "eu", name: "Európa", weight: 15, color: "var(--color-chart-2)", desc: "ASML, Nestlé, Novo Nordisk, LVMH, SAP…" },
  { key: "jp", name: "Japán", weight: 6, color: "var(--color-chart-3)", desc: "Toyota, Sony, Mitsubishi UFJ…" },
  { key: "em", name: "Feltörekvő piacok", weight: 11, color: "var(--color-chart-4)", desc: "TSMC, Tencent, Samsung, Alibaba…" },
  { key: "other", name: "Egyéb fejlett", weight: 6, color: "var(--color-chart-5)", desc: "Kanada, Ausztrália, UK kis cégek…" },
];

export function VwceBreakdown() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="rounded-3xl border border-border bg-card shadow-card p-6 md:p-10">
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-8 items-center">
        <div className="space-y-2">
          {regions.map((r, i) => (
            <motion.button
              key={r.key}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              onMouseEnter={() => setHover(r.key)}
              onMouseLeave={() => setHover(null)}
              className={`w-full text-left rounded-2xl border p-4 transition-all ${
                hover === r.key ? "border-primary bg-primary-soft shadow-card" : "border-border bg-background"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: r.color }} />
                  <span className="font-semibold">{r.name}</span>
                </div>
                <span className="font-display font-bold text-lg">{r.weight}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: r.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.weight}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                />
              </div>
              {hover === r.key && (
                <p className="mt-2 text-xs text-muted-foreground">{r.desc}</p>
              )}
            </motion.button>
          ))}
        </div>
        <div className="rounded-2xl gradient-hero p-8">
          <div className="text-xs font-semibold text-primary uppercase tracking-wider">VWCE – Vanguard FTSE All-World</div>
          <div className="font-display font-bold text-3xl mt-2">3.700+ cég · 49 ország</div>
          <p className="mt-3 text-sm text-muted-foreground">
            Egyetlen ETF megvásárlásával a világ teljes részvénypiacának kapitalizáció-súlyozott szeletét birtoklod. Automatikus újrasúlyozás, alacsony TER (0,22%), UCITS megfelelőség.
          </p>
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="rounded-xl bg-white/70 backdrop-blur p-3">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">TER</div>
              <div className="font-bold">0,22%</div>
            </div>
            <div className="rounded-xl bg-white/70 backdrop-blur p-3">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">Cégek</div>
              <div className="font-bold">3.700+</div>
            </div>
            <div className="rounded-xl bg-white/70 backdrop-blur p-3">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">Típus</div>
              <div className="font-bold">Acc</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
