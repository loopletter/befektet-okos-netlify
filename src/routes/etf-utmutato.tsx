import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { EtfFlow } from "@/components/site/EtfFlow";
import { VwceBreakdown } from "@/components/site/VwceBreakdown";
import { PortfolioExamples } from "@/components/site/PortfolioExamples";
import { Faq } from "@/components/site/Faq";

export const Route = createFileRoute("/etf-utmutato")({
  head: () => ({
    meta: [
      { title: "ETF útmutató kezdőknek 2026 – Mi az ETF, hogyan vegyél VWCE-t" },
      { name: "description", content: "Mi az ETF, hogyan működik, melyik ETF-et vedd kezdőként (VWCE, IWDA), UCITS, Acc vs Dist – magyar nyelvű komplett útmutató." },
      { property: "og:title", content: "ETF útmutató kezdőknek 2026" },
      { property: "og:description", content: "Mi az ETF, hogyan vásárolj, melyik a legjobb kezdőknek." },
      { property: "og:url", content: "/etf-utmutato" },
    ],
    links: [{ rel: "canonical", href: "/etf-utmutato" }],
  }),
  component: () => (
    <>
      <Section
        eyebrow="ETF kezdőknek"
        title="Mi az ETF és hogyan működik?"
        subtitle="Az ETF (Exchange Traded Fund) tőzsdén kereskedett indexkövető alap. Olcsó, diverzifikált, hosszú távon verhetetlen."
      >
        <div className="grid lg:grid-cols-2 gap-10"><EtfFlow /><VwceBreakdown /></div>
      </Section>
      <Section eyebrow="Portfólió példák" title="Hogyan állíts össze ETF portfóliót"><PortfolioExamples /></Section>
      <Section eyebrow="GYIK" title="ETF GYIK"><Faq /></Section>
    </>
  ),
});
