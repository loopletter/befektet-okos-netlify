import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Calculators } from "@/components/site/Calculators";

export const Route = createFileRoute("/kalkulatorok")({
  head: () => ({
    meta: [
      { title: "Befektetési kalkulátorok – Kamatos kamat, TBSZ adó, TER, FIRE" },
      { name: "description", content: "Ingyenes magyar befektetési kalkulátorok: kamatos kamat, TBSZ adó megtakarítás, TER költség, bróker díj, FIRE, lump sum vs DCA." },
      { property: "og:title", content: "Befektetési kalkulátorok – ETFKompasz" },
      { property: "og:description", content: "6 interaktív kalkulátor ETF és TBSZ befektetőknek." },
      { property: "og:url", content: "/kalkulatorok" },
    ],
    links: [{ rel: "canonical", href: "/kalkulatorok" }],
  }),
  component: () => (
    <Section
      eyebrow="Eszközök"
      title="Interaktív befektetési kalkulátorok"
      subtitle="Számold ki a saját adataiddal, hogyan alakulhat a portfóliód, mennyi adót spórolsz TBSZ-en, és mennyibe kerülhet a magas TER."
    >
      <Calculators />
    </Section>
  ),
});
