import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { BlogPreview, blogPosts } from "@/components/site/BlogPreview";

const clusters = [
  { name: "ETF alapok", slugs: ["vwce-vs-iwda"] },
  { name: "TBSZ", slugs: ["tbsz-utmutato"] },
  { name: "Brókerek", slugs: ["lightyear-velemeny"] },
  { name: "Stratégia", slugs: ["etf-vagy-allampapir", "havi-50000-ft", "kamatos-kamat"] },
];

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog – ETF, TBSZ, bróker cikkek magyaroknak" },
      { name: "description", content: "Friss cikkek ETF-ekről, TBSZ-ről, brókerekről, portfólió építésről és személyes pénzügyekről." },
      { property: "og:title", content: "ETFKompasz Blog" },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: () => (
    <>
      <Section
        eyebrow="Blog"
        title="Magyar nyelvű befektetési útmutatók"
        subtitle="ETF-ek, TBSZ, brókerek, portfólió, FIRE – minden, ami a magyar kezdő befektetőnek számít."
      >
        <BlogPreview />
      </Section>
      <Section eyebrow="Témakörök" title="Tematikus klaszterek">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {clusters.map(c => (
            <div key={c.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display font-bold text-lg mb-3">{c.name}</h3>
              <ul className="space-y-2 text-sm">
                {c.slugs.map(s => {
                  const p = blogPosts.find(b => b.slug === s);
                  return p ? <li key={s}><a className="text-muted-foreground hover:text-primary" href={`/blog/${s}`}>{p.title}</a></li> : null;
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  ),
});
