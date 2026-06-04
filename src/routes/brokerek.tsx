import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { BrokerComparison } from "@/components/site/BrokerComparison";
import { Faq } from "@/components/site/Faq";

export const Route = createFileRoute("/brokerek")({
  head: () => ({
    meta: [
      { title: "Legjobb bróker ETF-re 2026 – Lightyear, XTB, IBKR összehasonlítás" },
      { name: "description", content: "Lightyear vs XTB vs IBKR magyar összehasonlítás: ETF jutalék, TBSZ, FX díj, NAV bejelentés. Független 2026-os elemzés." },
      { property: "og:title", content: "Bróker összehasonlítás – Lightyear, XTB, IBKR" },
      { property: "og:description", content: "Független elemzés a 3 legjobb magyar ETF brókerről." },
      { property: "og:url", content: "/brokerek" },
    ],
    links: [{ rel: "canonical", href: "/brokerek" }],
  }),
  component: () => (
    <>
      <Section
        eyebrow="Bróker"
        title="A 3 legjobb bróker magyar ETF befektetőknek"
        subtitle="Lightyear, XTB és Interactive Brokers részletes összehasonlítása. Egyforma kártya struktúra, minden díj és funkció átlátható."
      >
        <BrokerComparison />
      </Section>
      <Section eyebrow="GYIK" title="Bróker GYIK"><Faq /></Section>
    </>
  ),
});
