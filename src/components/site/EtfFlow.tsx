import { motion } from "framer-motion";
import { User, Package, BarChart3, Building2, ArrowDown } from "lucide-react";

const steps = [
  { icon: User, title: "Befektető (te)", desc: "Brókeren keresztül vásárolsz" },
  { icon: Package, title: "ETF (pl. VWCE)", desc: "Egyetlen értékpapír – globális diverzifikáció" },
  { icon: BarChart3, title: "Index (FTSE All-World)", desc: "3700+ cég automatikus súlyozása" },
  { icon: Building2, title: "Valós cégek", desc: "Apple, Microsoft, ASML, Toyota..." },
];

export function EtfFlow() {
  return (
    <div className="grid gap-4 md:gap-6">
      {steps.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.12 }}
        >
          <div className="rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated transition-shadow p-5 flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-primary text-primary-foreground shrink-0">
              <s.icon className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display font-bold text-lg">{s.title}</div>
              <div className="text-sm text-muted-foreground">{s.desc}</div>
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className="flex justify-center my-1 text-primary/40">
              <ArrowDown className="h-5 w-5 animate-bounce" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
