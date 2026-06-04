import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export const blogPosts = [
  { slug: "vwce-vs-iwda", category: "ETF", title: "VWCE vs IWDA – melyik a jobb hosszú távra?", excerpt: "Részletes összehasonlítás: kitettség, költség, hozam, adózás.", read: "8 perc" },
  { slug: "tbsz-utmutato", category: "TBSZ", title: "TBSZ útmutató kezdőknek 2026", excerpt: "Mikor adómentes, mikor 10%, és mi történik feltöréskor.", read: "10 perc" },
  { slug: "lightyear-velemeny", category: "Bróker", title: "Lightyear vélemény – megéri 2026-ban?", excerpt: "Díjak, TBSZ kompatibilitás, NAV bejelentés, magyar nyelv.", read: "7 perc" },
  { slug: "etf-vagy-allampapir", category: "Stratégia", title: "ETF vagy állampapír – mikor melyik?", excerpt: "Időtáv, kockázat, hozam, infláció – mindenre van válasz.", read: "9 perc" },
  { slug: "havi-50000-ft", category: "Példa", title: "Havi 50.000 Ft befektetés – mi lesz belőle 30 év alatt?", excerpt: "Konkrét szimuláció kamatos kamat hatással, TBSZ-en.", read: "6 perc" },
  { slug: "kamatos-kamat", category: "Pénzügy", title: "A kamatos kamat – a világ 8. csodája", excerpt: "Miért lett az idő a legjobb barátod a befektetésben?", read: "5 perc" },
];

export function BlogPreview({ limit }: { limit?: number }) {
  const posts = limit ? blogPosts.slice(0, limit) : blogPosts;
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p, i) => (
        <motion.article
          key={p.slug}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <Link
            to="/blog/$slug"
            params={{ slug: p.slug }}
            className="group block rounded-2xl border border-border bg-card overflow-hidden shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all"
          >
            <div className="h-40 gradient-hero relative overflow-hidden">
              <div className="absolute top-4 left-4 inline-flex items-center rounded-full bg-white/80 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                {p.category}
              </div>
              <div className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground group-hover:scale-110 transition-transform">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors text-balance">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-3 text-xs text-muted-foreground">{p.read} olvasás</div>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  );
}
