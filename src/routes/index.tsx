import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Section } from "@/components/site/Section";
import { BrokerComparison } from "@/components/site/BrokerComparison";
import { Calculators } from "@/components/site/Calculators";
import { PortfolioExamples } from "@/components/site/PortfolioExamples";
import { EtfFlow } from "@/components/site/EtfFlow";
import { VwceBreakdown } from "@/components/site/VwceBreakdown";
import { Faq } from "@/components/site/Faq";
import { Newsletter } from "@/components/site/Newsletter";
import { BlogPreview } from "@/components/site/BlogPreview";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { StickyCta } from "@/components/site/StickyCta";
import { Compass, PiggyBank, Wallet, LineChart, ShieldCheck, Sparkles, GraduationCap, AlertTriangle, Calendar, Target } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ETFKompasz – Így kezdj befektetni 2026-ban (ETF + TBSZ útmutató)" },
      { name: "description", content: "Magyar nyelvű ETF és TBSZ útmutató kezdőknek: bróker összehasonlítás (Lightyear, XTB, IBKR), kamatos kamat kalkulátor, TBSZ adó kalkulátor, VWCE / IWDA portfólió példák." },
      { property: "og:title", content: "Így kezdj befektetni 2026-ban – ETFKompasz" },
      { property: "og:description", content: "Lépésről lépésre ETF + TBSZ útmutató magyar kezdőknek. Bróker összehasonlítás és interaktív kalkulátorok." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />

      <Section
        eyebrow="Első lépések"
        title="3 lépésben az első ETF vásárlásig"
        subtitle="Nem kell pénzügyi szakértőnek lenned. Ezt a sorrendet kövesd és a többit a kamatos kamat elvégzi helyetted."
      >
        <FeatureGrid items={[
          { icon: Compass, title: "1. Válassz brókert", desc: "Lightyear vagy XTB kezdőknek, IBKR ha komolyabb portfóliót építesz hosszú távra." },
          { icon: PiggyBank, title: "2. Nyiss TBSZ-t (vagy szimulálj)", desc: "Magyar TBSZ-en 5 év után minden hozam adómentes. Külföldi brókernél NAV jelentés kötelező." },
          { icon: Wallet, title: "3. Vásárolj globális ETF-et", desc: "VWCE vagy IWDA – egyetlen részvény több ezer cégben, 0,22% éves költségen." },
        ]} />
      </Section>

      <Section
        id="brokerek"
        eyebrow="Bróker összehasonlítás"
        title="A 3 legjobb bróker magyar ETF befektetőknek"
        subtitle="Független összehasonlítás: díjak, TBSZ kompatibilitás, NAV bejelentés, szabályozás – minden egy helyen."
      >
        <BrokerComparison />
      </Section>

      <Section
        id="kalkulatorok"
        eyebrow="Interaktív kalkulátorok"
        title="Számold ki a saját adataiddal"
        subtitle="6 pénzügyi kalkulátor: kamatos kamat, TBSZ adó megtakarítás, TER költség, bróker díj, FIRE cél és lump sum vs DCA."
      >
        <Calculators />
      </Section>

      <Section
        id="etf-utmutato"
        eyebrow="Mi az ETF?"
        title="Egy ETF, több ezer cég, globális diverzifikáció"
        subtitle="Az ETF egy tőzsdén kereskedett alap. Egy vásárlással egy egész indexet (pl. FTSE All-World) birtokolsz – passzívan, automatikusan és olcsón."
      >
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
          <EtfFlow />
          <div className="space-y-4">
            <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
              <h3 className="font-display font-bold text-xl">Miért érdemes ETF-be fektetni?</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  "Globális diverzifikáció egyetlen termékkel",
                  "Alacsony költség (TER 0,05–0,3%)",
                  "Magas likviditás, bármikor eladható",
                  "Hosszú távon ~7% reálhozam (történelmi átlag)",
                  "UCITS szabályozott, EU-s védelem",
                ].map(t => <li key={t} className="flex gap-2"><Sparkles className="h-4 w-4 text-primary mt-0.5 shrink-0" />{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="VWCE részletek"
        title="A világ teljes részvénypiaca egy ETF-ben"
        subtitle="A Vanguard FTSE All-World (VWCE) a legnépszerűbb magyar kezdő ETF. Nézd meg, miből áll össze."
      >
        <VwceBreakdown />
      </Section>

      <Section
        eyebrow="Portfólió példák"
        title="Melyik portfólió illik hozzád?"
        subtitle="Három referencia profil – konzervatív, kiegyensúlyozott, növekedési –, élő pie chart-okkal és súlyozással."
      >
        <PortfolioExamples />
      </Section>

      <Section
        id="tbsz"
        eyebrow="TBSZ útmutató"
        title="TBSZ – a magyar adómentes befektetés"
        subtitle="A Tartós Befektetési Számla 5 év után 0% adót jelent a hozamra. Évente 1 számla nyitható, és minden gyűjtőév külön kezelendő."
      >
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: "Gyűjtőév", desc: "A számla nyitásának naptári éve. Ekkor szabadon töltheted fel.", badge: "0. év" },
            { title: "3 éves lekötés", desc: "Ha 3 év után törsz fel, csak 10% szja-t fizetsz a hozamra.", badge: "+3 év" },
            { title: "5 év – adómentes", desc: "5 év tartás után minden hozam 100%-ban adómentes. 30%-ot spórolsz!", badge: "+5 év · 0% adó" },
          ].map((b, i) => (
            <div key={i} className={`rounded-2xl border p-6 shadow-card ${i === 2 ? "border-primary bg-primary-soft" : "border-border bg-card"}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">{b.badge}</div>
              <h3 className="font-display font-bold text-xl mt-2">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Kamatos kamat"
        title="A világ 8. csodája – számokkal"
        subtitle="Albert Einsteinnek tulajdonított idézet. Mi inkább megmutatjuk grafikonon, miért igaz."
      >
        <FeatureGrid items={[
          { icon: LineChart, title: "Havi 25.000 Ft · 30 év", desc: "~30 millió Ft 7% éves hozammal. Befizetés: 9 millió. Profit: 21 millió." },
          { icon: LineChart, title: "Havi 50.000 Ft · 30 év", desc: "~60 millió Ft. A korai indulás többet ér, mint a magas összeg." },
          { icon: LineChart, title: "Havi 100.000 Ft · 30 év", desc: "~122 millió Ft. TBSZ-en adómentesen – ez nyugdíj-szintű vagyon." },
        ]} />
      </Section>

      <Section
        eyebrow="ETF vagy állampapír?"
        title="Mikor melyik a jobb választás?"
        subtitle="Egyiknek sem ellensége a másik. A jó portfólióban mindkettő szerepel – csak más célra."
      >
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-border bg-card p-7 shadow-card">
            <h3 className="font-display font-bold text-2xl flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-primary" /> Állampapír (MÁP+, PMÁP)</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>✓ Biztonság, állami garancia</li>
              <li>✓ Vészalapra és rövid távú célra (1-3 év) ideális</li>
              <li>✓ Inflációkövető (PMÁP)</li>
              <li>✗ Hosszú távon az ETF-ek lényegesen jobb reálhozamot produkálnak</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-primary bg-primary-soft p-7 shadow-card">
            <h3 className="font-display font-bold text-2xl flex items-center gap-2"><LineChart className="h-6 w-6 text-primary" /> Globális ETF (VWCE/IWDA)</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>✓ Hosszú távon (10+ év) ~7% reálhozam</li>
              <li>✓ Globális diverzifikáció</li>
              <li>✓ TBSZ-en adómentes</li>
              <li>✗ Rövid távon volatilis (akár –40% is lehet)</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Élethelyzetek"
        title="Befektetés bármelyik életszakaszban"
        subtitle="A legjobb idő befektetni 10 éve volt. A második legjobb idő – most."
      >
        <FeatureGrid items={[
          { icon: GraduationCap, title: "Befektetés 20 évesen", desc: "Időd van. Havi 25.000 Ft is millió forintos vagyont termel. Indulj VWCE-vel." },
          { icon: Target, title: "Befektetés 30 évesen", desc: "Karrier + család. Havi 50–100.000 Ft + TBSZ – a kombináció verhetetlen." },
          { icon: Calendar, title: "Befektetés 40 évesen", desc: "Még 25+ év nyugdíjig. A 60/40 vagy 70/30 részvény-kötvény portfólió ideális." },
          { icon: PiggyBank, title: "FIRE Magyarországon", desc: "Pénzügyi függetlenség 25× éves kiadás portfólióval és 4% szabállyal." },
          { icon: ShieldCheck, title: "Vészalap előbb", desc: "3-6 havi kiadásnak megfelelő összeg PMÁP-ban, mielőtt ETF-be lépsz." },
          { icon: AlertTriangle, title: "Tipikus hibák", desc: "Time-the-market, panic sell, túl drága aktív alap, deviza pánik – mindet kerüld." },
        ]} />
      </Section>

      <Section
        id="blog"
        eyebrow="Friss tartalom"
        title="Cikkek és útmutatók"
        subtitle="50+ részletes magyar nyelvű cikk ETF-ekről, TBSZ-ről, brókerekről és személyes pénzügyekről."
      >
        <BlogPreview limit={6} />
      </Section>

      <Section
        eyebrow="GYIK"
        title="Gyakori kérdések magyar befektetőktől"
        subtitle="Minden, amit kérdeznének tőled a befektetésről – válaszokkal."
      >
        <Faq />
      </Section>

      <Section>
        <Newsletter />
      </Section>

      <StickyCta />
    </>
  );
}
