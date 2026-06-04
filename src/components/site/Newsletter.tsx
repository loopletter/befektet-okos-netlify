import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2 } from "lucide-react";
import { z } from "zod";

const schema = z.string().trim().email("Adj meg érvényes email címet").max(255);

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div id="newsletter" className="relative overflow-hidden rounded-3xl gradient-primary p-8 md:p-14 text-primary-foreground shadow-elevated">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
      <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
            <Mail className="h-3.5 w-3.5" /> Heti pénzügyi insight
          </div>
          <h3 className="mt-4 text-3xl md:text-4xl font-bold text-balance">
            Csatlakozz 12.000+ magyar befektetőhöz
          </h3>
          <p className="mt-3 text-primary-foreground/80 max-w-lg">
            Minden héten egy email: új ETF elemzések, TBSZ tippek, bróker frissítések és piaci kommentár – spam nélkül.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const r = schema.safeParse(email);
            if (!r.success) { setError(r.error.issues[0].message); return; }
            setError(null);
            setDone(true);
          }}
          className="w-full"
        >
          {done ? (
            <div className="rounded-2xl bg-white/10 backdrop-blur p-6 flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6" />
              <div>
                <div className="font-bold">Sikeres feliratkozás!</div>
                <div className="text-sm text-primary-foreground/80">Ellenőrizd az emailed a megerősítéshez.</div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white/10 backdrop-blur p-2 flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="email@pelda.hu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                className="bg-white text-foreground border-0 h-12 text-base"
              />
              <Button type="submit" size="lg" variant="secondary" className="h-12 px-6 font-semibold">
                Feliratkozom
              </Button>
            </div>
          )}
          {error && <div className="mt-2 text-sm text-warning">{error}</div>}
          <p className="mt-3 text-xs text-primary-foreground/60">Kiiratkozás bármikor. Adatkezelés a GDPR szerint.</p>
        </form>
      </div>
    </div>
  );
}
