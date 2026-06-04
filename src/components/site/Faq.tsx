import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Hogyan működik az ETF?", a: "Az ETF (Exchange Traded Fund) egy tőzsdén kereskedett alap, ami automatikusan követ egy indexet (pl. FTSE All-World). Egyetlen részvény vásárlásával több ezer cég részvényéből kapsz egy kis szeletet, alacsony költséggel és automatikus diverzifikációval." },
  { q: "Melyik ETF-et vegyem kezdőként?", a: "Hosszú távra kezdőknek a globális, akkumuláló (Acc), UCITS ETF-eket ajánljuk. A VWCE (Vanguard FTSE All-World) és az IWDA (iShares Core MSCI World) a két legnépszerűbb választás Magyarországon." },
  { q: "Megéri TBSZ-t nyitni?", a: "Igen, hosszú távra szinte mindig megéri. 5 év tartás után minden hozam adómentes (15% szja + 15% szocho megspórolható), 3 év után 10%-os kedvezményes kulcs vonatkozik. Egy 5 milliós profiton ez 1,5 millió Ft megtakarítást jelent." },
  { q: "Melyik bróker jó ETF vásárlásra?", a: "Kezdőknek a Lightyear vagy XTB ajánlott magyar nyelvű felülete és 0 jutalékos ETF kereskedése miatt. Profibb, hosszú távú befektetőknek az Interactive Brokers (IBKR) a legolcsóbb FX díjjal és a legszélesebb ETF kínálattal." },
  { q: "Lightyear vagy XTB jobb TBSZ-re?", a: "Sem a Lightyear, sem az XTB nem nyit natív TBSZ-t Magyarországon – mindkettő külföldi bróker, ezért NAV felé manuális bejelentés kötelező. Hivatalos TBSZ-re magyar brókert (pl. Erste, Concorde) válassz, vagy alkalmazz külföldi brókernél TBSZ-szerű hosszú távú tartási stratégiát." },
  { q: "VWCE vagy IWDA jobb hosszú távra?", a: "A VWCE tartalmazza a feltörekvő piacokat is (kb. 11% EM kitettség), míg az IWDA csak a fejlett piacokat fedi le. Hosszú távra a VWCE a teljesebb globális kitettség miatt népszerűbb választás." },
  { q: "Acc vagy Dist ETF jobb TBSZ-re?", a: "TBSZ-en mindenképp Acc (akkumuláló) ETF-et válassz – a kifizetett osztalék azonnal adóköteles lenne, míg az akkumuláló ETF-ek automatikusan visszaforgatják a hozamot, így a TBSZ adóelőnyei maximalizálhatók." },
  { q: "Kell NAV-nak bejelenteni a külföldi brókert?", a: "Igen. Magyar adóügyi illetőség mellett minden külföldi pénzügyi számlát (Lightyear, XTB, IBKR) be kell jelenteni az 17T101E nyomtatványon, és az éves SZJA bevallásban szerepeltetni kell a hozamokat és árfolyamnyereséget." },
  { q: "ETF vagy állampapír jobb kezdőknek?", a: "Rövid távra (1-3 év) és vészalapra az állampapír (MÁP Plusz, PMÁP) biztonságos és inflációkövető. Hosszú távra (10+ év) a globális ETF-ek történelmileg lényegesen magasabb hozamot produkáltak (~7% reálhozam vs. ~2-3% reálhozam)." },
  { q: "Mi az a TER és miért fontos?", a: "A TER (Total Expense Ratio) az ETF éves költségmutatója. Egy 0,22% TER mellett évi 22.000 Ft költséged van 10 millió forinton, míg egy 1,8% TER 180.000 Ft – 30 év alatt ez milliós különbség lehet a végösszegben." },
  { q: "Mennyi pénzzel érdemes elkezdeni?", a: "Akár 5.000-10.000 Ft / hó is elég kezdéshez. A legfontosabb a rendszeresség és az időtáv, nem a kezdő összeg. Havi 50.000 Ft + 7% hozam mellett 30 év alatt ~60 millió Ft halmozható fel." },
  { q: "Mi az a UCITS ETF?", a: "UCITS az EU egységes befektetési alap szabályozása. UCITS ETF-eket vehetnek meg az EU-ban élő lakossági befektetők, amerikai (nem-UCITS) ETF-eket viszont nem. Mindig UCITS-jelölésű ETF-et válassz." },
];

export function Faq() {
  return (
    <>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-card">
            <AccordionTrigger className="text-left text-base font-semibold hover:no-underline py-5">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-5">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }} />
    </>
  );
}
