import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Faq } from "@/components/site/Faq";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { Calendar, ShieldCheck, AlertTriangle, FileText, Globe, Percent } from "lucide-react";

export const Route = createFileRoute("/tbsz")({
  head: () => ({
    meta: [
      { title: "TBSZ útmutató 2026 – Tartós Befektetési Számla magyarázat" },
      { name: "description", content: "TBSZ útmutató kezdőknek: gyűjtőév, 3 éves és 5 éves lekötés, adómentesség, NAV bejelentés, feltörés, öröklés." },
      { property: "og:title", content: "TBSZ útmutató 2026" },
      { property: "og:description", content: "Minden, amit a Tartós Befektetési Számláról tudni kell." },
      { property: "og:url", content: "/tbsz" },
    ],
    links: [{ rel: "canonical", href: "/tbsz" }],
  }),
  component: () => (
    <>
      <Section
        eyebrow="TBSZ"
        title="A Tartós Befektetési Számla – magyar adóelőny"
        subtitle="5 év tartás után minden hozam adómentes. 30% szja+szocho megspórolása legálisan, törvényesen."
      >
        <FeatureGrid items={[
          { icon: Calendar, title: "Gyűjtőév", desc: "A nyitás naptári éve. Évente új TBSZ nyitható." },
          { icon: Percent, title: "3 év · 10% adó", desc: "Kedvezményes szja kulcs 3 év után." },
          { icon: ShieldCheck, title: "5 év · 0% adó", desc: "Teljes adómentesség minden hozamra." },
          { icon: AlertTriangle, title: "Feltörés", desc: "Normál 15% szja vonatkozik a hozamra." },
          { icon: FileText, title: "NAV bejelentés", desc: "Külföldi brókernél kötelező a számla bejelentés." },
          { icon: Globe, title: "Külföldre költözés", desc: "Adóügyi illetőség változása esetén speciális szabályok." },
        ]} />
      </Section>
      <Section eyebrow="GYIK" title="TBSZ GYIK"><Faq /></Section>
    </>
  ),
});
