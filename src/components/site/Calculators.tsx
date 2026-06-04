import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, ComposedChart,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";


const fmt = (n: number) => new Intl.NumberFormat("hu-HU").format(Math.round(n));
const fmtM = (n: number) => `${(n / 1_000_000).toFixed(2)} M Ft`;

export function Calculators() {
  return (
    <Tabs defaultValue="compound" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 h-auto gap-1 bg-secondary p-1.5">
        <TabsTrigger value="compound">Kamatos kamat</TabsTrigger>
        <TabsTrigger value="tbsz">TBSZ adó</TabsTrigger>
        <TabsTrigger value="ter">TER költség</TabsTrigger>
        <TabsTrigger value="broker">Bróker díj</TabsTrigger>
        <TabsTrigger value="fire">FIRE</TabsTrigger>
        <TabsTrigger value="dca">Lump sum vs DCA</TabsTrigger>
      </TabsList>

      <TabsContent value="compound" className="mt-6"><CompoundCalc /></TabsContent>
      <TabsContent value="tbsz" className="mt-6"><TbszCalc /></TabsContent>
      <TabsContent value="ter" className="mt-6"><TerCalc /></TabsContent>
      <TabsContent value="broker" className="mt-6"><BrokerCalc /></TabsContent>
      <TabsContent value="fire" className="mt-6"><FireCalc /></TabsContent>
      <TabsContent value="dca" className="mt-6"><DcaCalc /></TabsContent>
    </Tabs>
  );
}

function CalcShell({ inputs, children }: { inputs: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      className="grid lg:grid-cols-[360px_1fr] gap-6 rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card"
    >
      <div className="space-y-5">{inputs}</div>
      <div className="min-h-[360px]">{children}</div>
    </motion.div>
  );
}

function SliderInput({ label, value, onChange, min, max, step, suffix }: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; step: number; suffix?: string;
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <Label className="text-sm font-medium">{label}</Label>
        <span className="text-sm font-bold text-primary">{fmt(value)}{suffix && ` ${suffix}`}</span>
      </div>
      <Slider value={[value]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}

/* ---------- Calc 1: Compound ---------- */
function CompoundCalc() {
  const [monthly, setMonthly] = useState(50000);
  const [initial, setInitial] = useState(0);
  const [years, setYears] = useState(25);
  const [rate, setRate] = useState(7);

  const data = useMemo(() => {
    const arr = [] as { year: string; value: number; contributions: number }[];
    let bal = initial;
    let con = initial;
    arr.push({ year: "0", value: bal, contributions: con });
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        bal = (bal + monthly) * (1 + rate / 100 / 12);
        con += monthly;
      }
      arr.push({ year: `${y}`, value: bal, contributions: con });
    }
    return arr;
  }, [monthly, initial, years, rate]);

  const final = data[data.length - 1];
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Havi befektetés" value={monthly} onChange={setMonthly} min={5000} max={500000} step={5000} suffix="Ft" />
        <SliderInput label="Induló tőke" value={initial} onChange={setInitial} min={0} max={20_000_000} step={100_000} suffix="Ft" />
        <SliderInput label="Időtáv" value={years} onChange={setYears} min={1} max={45} step={1} suffix="év" />
        <SliderInput label="Várható éves hozam" value={rate} onChange={setRate} min={1} max={15} step={0.5} suffix="%" />
        <ResultGrid items={[
          ["Végösszeg", fmtM(final.value), "primary"],
          ["Befizetés", fmtM(final.contributions)],
          ["Profit", fmtM(final.value - final.contributions), "success"],
        ]} />
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
          <Tooltip formatter={(v: number) => fmtM(v)} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Legend />
          <Area name="Portfólió értéke" type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#g1)" />
          <Area name="Befizetett összeg" type="monotone" dataKey="contributions" stroke="var(--color-chart-3)" strokeWidth={2} fill="transparent" strokeDasharray="4 4" />
        </AreaChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

/* ---------- Calc 2: TBSZ ---------- */
function TbszCalc() {
  const [profit, setProfit] = useState(5_000_000);
  const [years, setYears] = useState(5);
  const normalTax = profit * 0.30; // 15% szja + 15% szocho
  const tbszTax = years >= 5 ? 0 : years >= 3 ? profit * 0.10 : profit * 0.15;
  const saved = normalTax - tbszTax;

  const data = [
    { name: "Normál számla", tax: normalTax },
    { name: "TBSZ", tax: tbszTax },
  ];
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Várható profit" value={profit} onChange={setProfit} min={500_000} max={50_000_000} step={500_000} suffix="Ft" />
        <SliderInput label="Tartási idő" value={years} onChange={setYears} min={1} max={10} step={1} suffix="év" />
        <div className="rounded-xl bg-primary-soft p-4 text-sm">
          {years >= 5 ? "5 év után: 0% adó (teljes mentesség)" : years >= 3 ? "3–5 év között: 10% adó" : "3 év előtti feltörés: normál 15% szja"}
        </div>
        <ResultGrid items={[
          ["Normál adó", fmtM(normalTax)],
          ["TBSZ adó", fmtM(tbszTax)],
          ["Megtakarítás", fmtM(saved), "success"],
        ]} />
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} tick={{ fontSize: 11 }} />
          <Tooltip formatter={(v: number) => fmtM(v)} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Bar dataKey="tax" name="Fizetendő adó" fill="var(--color-primary)" radius={[12, 12, 0, 0]} animationDuration={1200} />
        </BarChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

/* ---------- Calc 3: TER ---------- */
function TerCalc() {
  const [initial, setInitial] = useState(5_000_000);
  const [years, setYears] = useState(25);
  const [rate, setRate] = useState(7);
  const [terA, setTerA] = useState(0.22);
  const [terB, setTerB] = useState(1.8);
  const data = useMemo(() => {
    const arr = [];
    for (let y = 0; y <= years; y++) {
      arr.push({
        year: `${y}`,
        etf: initial * Math.pow(1 + (rate - terA) / 100, y),
        fund: initial * Math.pow(1 + (rate - terB) / 100, y),
      });
    }
    return arr;
  }, [initial, years, rate, terA, terB]);
  const last = data[data.length - 1];
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Induló tőke" value={initial} onChange={setInitial} min={100_000} max={50_000_000} step={100_000} suffix="Ft" />
        <SliderInput label="Időtáv" value={years} onChange={setYears} min={1} max={40} step={1} suffix="év" />
        <SliderInput label="Bruttó éves hozam" value={rate} onChange={setRate} min={3} max={12} step={0.25} suffix="%" />
        <SliderInput label="ETF TER" value={terA} onChange={(v) => setTerA(Number(v.toFixed(2)))} min={0.05} max={1} step={0.01} suffix="%" />
        <SliderInput label="Aktív alap TER" value={terB} onChange={(v) => setTerB(Number(v.toFixed(2)))} min={0.5} max={3} step={0.05} suffix="%" />
        <ResultGrid items={[
          ["ETF végérték", fmtM(last.etf), "primary"],
          ["Alap végérték", fmtM(last.fund)],
          ["Különbség", fmtM(last.etf - last.fund), "success"],
        ]} />
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} tick={{ fontSize: 11 }} />
          <Tooltip formatter={(v: number) => fmtM(v)} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Legend />
          <Line name="Alacsony TER ETF" type="monotone" dataKey="etf" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
          <Line name="Magas TER alap" type="monotone" dataKey="fund" stroke="var(--color-destructive)" strokeWidth={3} strokeDasharray="6 4" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

/* ---------- Calc 4: Broker ---------- */
function BrokerCalc() {
  const [monthly, setMonthly] = useState(100000);
  const fees: Record<string, number> = { Lightyear: 0.0035, XTB: 0.005, IBKR: 0.0002 };
  const data = useMemo(() => {
    const annualInvest = monthly * 12;
    return Object.entries(fees).map(([name, fx]) => {
      const annual = annualInvest * fx;
      const tenYear = annual * 10;
      return { name, annual, tenYear };
    });
  }, [monthly]);
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Havi befektetés" value={monthly} onChange={setMonthly} min={10000} max={1_000_000} step={10000} suffix="Ft" />
        <div className="text-sm text-muted-foreground">
          Becsült éves és 10 éves devizaváltási költség a leggyakoribb brókerek átlagos díjaival.
        </div>
        <ResultGrid items={data.map(d => [d.name, `${fmt(d.annual)} Ft / év`])} />
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
          <Tooltip formatter={(v: number) => `${fmt(v)} Ft`} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Legend />
          <Bar dataKey="annual" name="Éves költség" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} />
          <Bar dataKey="tenYear" name="10 éves költség" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

/* ---------- Calc 5: FIRE ---------- */
function FireCalc() {
  const [expenses, setExpenses] = useState(400000);
  const [swr, setSwr] = useState(4);
  const [current, setCurrent] = useState(2_000_000);
  const annual = expenses * 12;
  const target = annual / (swr / 100);
  const progress = Math.min(100, (current / target) * 100);
  const data = Array.from({ length: 26 }, (_, y) => ({
    year: y,
    target: target,
    portfolio: current * Math.pow(1.07, y),
  }));
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Havi kiadás" value={expenses} onChange={setExpenses} min={150000} max={2_000_000} step={10000} suffix="Ft" />
        <SliderInput label="Jelenlegi tőke" value={current} onChange={setCurrent} min={0} max={100_000_000} step={500_000} suffix="Ft" />
        <SliderInput label="Safe withdrawal rate" value={swr} onChange={(v) => setSwr(Number(v.toFixed(1)))} min={2.5} max={6} step={0.1} suffix="%" />
        <ResultGrid items={[
          ["FIRE cél", fmtM(target), "primary"],
          ["Haladás", `${progress.toFixed(1)}%`, "success"],
        ]} />
        <div className="h-3 rounded-full bg-secondary overflow-hidden">
          <div className="h-full gradient-primary transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="gfire" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-success)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="var(--color-success)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
          <Tooltip formatter={(v: number) => fmtM(v)} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Legend />
          <Area name="Vagyon növekedés" type="monotone" dataKey="portfolio" stroke="var(--color-success)" fill="url(#gfire)" strokeWidth={2.5} />
          <Line name="FIRE cél" type="monotone" dataKey="target" stroke="var(--color-primary)" strokeDasharray="6 4" strokeWidth={2} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

/* ---------- Calc 6: Lump sum vs DCA ---------- */
function DcaCalc() {
  const [amount, setAmount] = useState(12_000_000);
  const [years, setYears] = useState(10);
  const rate = 0.07;
  const data = useMemo(() => {
    const arr = [];
    const monthly = amount / (years * 12);
    let lump = amount;
    let dca = 0;
    for (let y = 0; y <= years; y++) {
      arr.push({ year: y, lump: lump * Math.pow(1 + rate, y), dca: dca });
      // simulate DCA for next year
      for (let m = 0; m < 12; m++) dca = (dca + monthly) * (1 + rate / 12);
    }
    return arr;
  }, [amount, years]);
  const final = data[data.length - 1];
  return (
    <CalcShell inputs={
      <>
        <SliderInput label="Befektetendő összeg" value={amount} onChange={setAmount} min={1_000_000} max={100_000_000} step={500_000} suffix="Ft" />
        <SliderInput label="Időtáv" value={years} onChange={setYears} min={1} max={20} step={1} suffix="év" />
        <ResultGrid items={[
          ["Lump sum", fmtM(final.lump), "primary"],
          ["DCA", fmtM(final.dca)],
          ["Különbség", fmtM(final.lump - final.dca), "success"],
        ]} />
        <p className="text-xs text-muted-foreground">Várható hozam: 7% / év. Lump sum statisztikailag ~66%-ban veri a DCA-t, de a DCA pszichológiailag könnyebb.</p>
      </>
    }>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
          <Tooltip formatter={(v: number) => fmtM(v)} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
          <Legend />
          <Line type="monotone" name="Lump sum" dataKey="lump" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
          <Line type="monotone" name="DCA (havi)" dataKey="dca" stroke="var(--color-chart-3)" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </CalcShell>
  );
}

function ResultGrid({ items }: { items: (string | undefined)[][] }) {
  return (
    <div className="grid gap-2 pt-2 border-t border-border">
      {items.map(([k, v, color]) => (
        <div key={k} className="flex items-baseline justify-between text-sm">
          <span className="text-muted-foreground">{k}</span>
          <span className={`font-bold ${color === "primary" ? "text-primary text-lg" : color === "success" ? "text-success" : "text-foreground"}`}>{v}</span>
        </div>
      ))}
    </div>
  );
}
