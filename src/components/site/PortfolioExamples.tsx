import { useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const profiles = {
  conservative: {
    name: "Konzervatív",
    desc: "Alacsony kockázattűrés, közelgő nyugdíj vagy rövidebb időtáv.",
    horizon: "5-10 év",
    risk: "Alacsony",
    data: [
      { name: "Globális kötvény ETF", value: 60, color: "var(--color-chart-1)" },
      { name: "Globális részvény ETF (VWCE)", value: 30, color: "var(--color-chart-2)" },
      { name: "Készpénz / állampapír", value: 10, color: "var(--color-chart-3)" },
    ],
  },
  balanced: {
    name: "Kiegyensúlyozott",
    desc: "Közepes kockázattűrés, 10-20 éves időtáv.",
    horizon: "10-20 év",
    risk: "Közepes",
    data: [
      { name: "Globális részvény ETF (VWCE)", value: 60, color: "var(--color-chart-1)" },
      { name: "Globális kötvény ETF", value: 25, color: "var(--color-chart-2)" },
      { name: "Feltörekvő piac ETF", value: 10, color: "var(--color-chart-3)" },
      { name: "Készpénz", value: 5, color: "var(--color-chart-4)" },
    ],
  },
  growth: {
    name: "Növekedési",
    desc: "Hosszú időtáv, magas kockázattűrés, max. hozam keresés.",
    horizon: "20+ év",
    risk: "Magas",
    data: [
      { name: "VWCE (FTSE All-World)", value: 80, color: "var(--color-chart-1)" },
      { name: "Feltörekvő piac ETF", value: 15, color: "var(--color-chart-2)" },
      { name: "Tematikus ETF", value: 5, color: "var(--color-chart-3)" },
    ],
  },
} as const;

type ProfileKey = keyof typeof profiles;

export function PortfolioExamples() {
  const [active, setActive] = useState<ProfileKey>("balanced");
  const p = profiles[active];

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-card">
      <div className="flex flex-wrap gap-2 mb-8">
        {(Object.keys(profiles) as ProfileKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              active === k
                ? "bg-primary text-primary-foreground shadow-card"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {profiles[k].name}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div key={active} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={[...p.data]} dataKey="value" nameKey="name" innerRadius={70} outerRadius={130} paddingAngle={3} animationDuration={800}>
                {p.data.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div key={`txt-${active}`} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <h3 className="font-display font-bold text-2xl">{p.name} portfólió</h3>
          <p className="mt-2 text-muted-foreground">{p.desc}</p>
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="rounded-xl bg-secondary p-4">
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Időtáv</div>
              <div className="font-bold text-lg">{p.horizon}</div>
            </div>
            <div className="rounded-xl bg-secondary p-4">
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Kockázat</div>
              <div className="font-bold text-lg">{p.risk}</div>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {p.data.map((d) => (
              <li key={d.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                <span className="flex items-center gap-3 text-sm">
                  <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-bold">{d.value}%</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
