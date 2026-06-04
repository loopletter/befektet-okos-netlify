import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { blogPosts } from "@/components/site/BlogPreview";
import { Newsletter } from "@/components/site/Newsletter";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const p = blogPosts.find(b => b.slug === params.slug);
    const title = p ? `${p.title} – ETFKompasz Blog` : "Cikk – ETFKompasz";
    const desc = p?.excerpt ?? "Magyar nyelvű ETF és befektetési cikk.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: p?.title ?? "Cikk" },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { slug } = Route.useParams();
  const post = blogPosts.find(b => b.slug === slug);
  if (!post) {
    return (
      <Section title="A cikk nem található">
        <Link to="/blog" className="text-primary">← Vissza a bloghoz</Link>
      </Section>
    );
  }
  return (
    <>
      <article>
        <Section>
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> Vissza a bloghoz
          </Link>
          <div className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{post.category}</div>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-balance">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          <div className="mt-3 text-sm text-muted-foreground">{post.read} olvasás</div>

          <div className="prose prose-lg mt-10 max-w-3xl space-y-6 text-foreground">
            <p>
              Ez a cikk részletesen tárgyalja a <strong>{post.title.toLowerCase()}</strong> témakörét magyar kezdő
              befektetők szempontjából. A tartalom folyamatos bővítés alatt áll.
            </p>
            <h2 className="text-2xl font-display font-bold pt-4">Miért fontos ez a téma?</h2>
            <p>A magyar befektetőknek külön kihívást jelent a TBSZ szabályozás, a NAV bejelentési kötelezettség és a deviza kockázat. Cikkeink ezekre a problémákra adnak gyakorlati válaszokat.</p>
            <h2 className="text-2xl font-display font-bold pt-4">Kapcsolódó tartalmak</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><Link to="/etf-utmutato" className="text-primary hover:underline">ETF útmutató</Link></li>
              <li><Link to="/tbsz" className="text-primary hover:underline">TBSZ útmutató</Link></li>
              <li><Link to="/brokerek" className="text-primary hover:underline">Bróker összehasonlítás</Link></li>
              <li><Link to="/kalkulatorok" className="text-primary hover:underline">Kalkulátorok</Link></li>
            </ul>
          </div>
        </Section>
        <Section><Newsletter /></Section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          articleSection: post.category,
        }),
      }} />
    </>
  );
}
