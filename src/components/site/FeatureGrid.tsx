import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function FeatureGrid({ items }: { items: { icon: LucideIcon; title: string; desc: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary mb-4">
            <f.icon className="h-5 w-5" />
          </div>
          <h3 className="font-display font-bold text-lg">{f.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
