import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2,
  Sparkles,
  CheckCircle2,
  LayoutDashboard,
  Share2,
  Filter,
  RefreshCcw,
  FileDown,
  ChevronRight,
  Database,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

/* ============================================================
   SECTION 2 — DASHBOARDS (AutoDash AI wizard)
   3D walkthrough: Choose data → AI analyzing → Review insights → Generated dashboard
   ============================================================ */

const STEPS = [
  { key: "data", title: "Choose data", desc: "File or database." },
  { key: "ai", title: "AI analyzes", desc: "Reads · profiles · detects KPIs." },
  { key: "review", title: "Review insights", desc: "Curate AI-detected KPIs & charts." },
  { key: "result", title: "Generated dashboard", desc: "12-col grid · filter · share · export." },
];

const useAutoCycle = (n, ms = 3400) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((p) => (p + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms, paused]);
  const setManual = (next) => {
    setPaused(true);
    setI(next);
  };
  return [i, setManual];
};

const FrameHeader = ({ title, right }) => (
  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-brand-100/60 bg-white/60">
    <span className="h-2.5 w-2.5 rounded-full bg-brand-300" />
    <span className="h-2.5 w-2.5 rounded-full bg-brand-200" />
    <span className="h-2.5 w-2.5 rounded-full bg-brand-100" />
    <div className="ml-3 px-3 py-0.5 rounded-full bg-white/70 border border-brand-100 text-[11px] font-mono text-slate-500">
      {title}
    </div>
    {right && <div className="ml-auto">{right}</div>}
  </div>
);

const StepRail = ({ steps, active, onSelect, testIdPrefix }) => (
  <div className="space-y-1.5">
    {steps.map((s, i) => {
      const isActive = i === active;
      const isDone = i < active;
      return (
        <button
          key={s.key}
          onClick={() => onSelect(i)}
          data-testid={`${testIdPrefix}-step-${i}`}
          className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-all relative overflow-hidden ${
            isActive
              ? "bg-white border-brand-300 shadow-glass"
              : isDone
              ? "bg-brand-50/40 border-brand-100/60"
              : "bg-white/40 border-brand-100/30 hover:bg-white/60"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`h-7 w-7 rounded-full flex items-center justify-center text-[12px] font-medium shrink-0 ${
                isActive
                  ? "bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-cta"
                  : isDone
                  ? "bg-brand-200 text-brand-800"
                  : "bg-brand-50 text-brand-500"
              }`}
            >
              {isDone ? <CheckCircle2 className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}
            </div>
            <div className="flex-1 min-w-0">
              <div className={`text-[14px] font-medium leading-tight ${isActive ? "text-slate-900" : "text-slate-700"}`}>
                {s.title}
              </div>
              <div className="text-[12.5px] text-slate-500 mt-0.5">{s.desc}</div>
            </div>
            {isActive && <ChevronRight className="h-4 w-4 text-brand-500 shrink-0" />}
          </div>
          {isActive && <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-500 to-brand-400" />}
        </button>
      );
    })}
  </div>
);

/* Mock screens */

const trendData = [
  { name: "W1", value: 24 },
  { name: "W2", value: 38 },
  { name: "W3", value: 28 },
  { name: "W4", value: 52 },
  { name: "W5", value: 42 },
  { name: "W6", value: 64 },
  { name: "W7", value: 78 },
];
const ordersData = trendData.map((d) => ({ ...d, value: d.value * 1.4 }));
const pieData = [
  { name: "Organic", value: 42, color: "#C8623F" },
  { name: "Referral", value: 28, color: "#D4815E" },
  { name: "Paid", value: 18, color: "#E0A488" },
  { name: "Other", value: 12, color: "#ECC7B6" },
];

const ChooseData = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="p-6"
  >
    <div className="flex items-center gap-1 p-1 rounded-full bg-cream-100 border border-brand-100 w-fit mb-4 text-[12px]">
      <span className="px-3 py-1 rounded-full bg-slate-900 text-white font-medium">Files</span>
      <span className="px-3 py-1 rounded-full text-slate-600">Databases</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      {[
        { name: "sales_2025.csv", rows: "412K rows", sel: true },
        { name: "ad_spend.xlsx", rows: "1.8K rows", sel: false },
        { name: "+ Upload a new file", rows: "Drag or click", upload: true },
        { name: "+ Connect a database", rows: "Postgres · MySQL · …", upload: true },
      ].map((c, i) => (
        <motion.div
          key={c.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`rounded-2xl border p-4 ${
            c.sel
              ? "bg-gradient-to-br from-brand-50 to-white border-brand-300 shadow-sm"
              : c.upload
              ? "bg-white/60 border-dashed border-brand-200/80"
              : "bg-white/80 border-brand-100"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-[13px] font-medium text-slate-800 truncate">{c.name}</div>
            {c.sel && <CheckCircle2 className="h-4 w-4 text-brand-700" />}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">{c.rows}</div>
        </motion.div>
      ))}
    </div>
    <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-4 py-2 text-[13px] font-medium">
      <Wand2 className="h-3.5 w-3.5" /> Analyze with AI
    </button>
  </motion.div>
);

const AIAnalyzing = () => {
  const stages = [
    "Reading your data",
    "Profiling columns & types",
    "Detecting KPIs & metrics",
    "Selecting the best charts",
    "Composing your insights",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => Math.min(p + 1, stages.length - 1)), 600);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-8"
    >
      <div className="flex items-center justify-center mb-6">
        <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-400 flex items-center justify-center shadow-cta">
          <Sparkles className="h-8 w-8 text-white" />
          <span className="absolute -inset-2 rounded-full border-2 border-brand-300/50 animate-ping" />
        </div>
      </div>
      <div className="text-center mb-5">
        <div className="font-display text-[20px] text-slate-900">AI is analyzing your data…</div>
        <div className="text-[12.5px] text-slate-500 mt-1">This usually takes 8–12 seconds.</div>
      </div>
      <div className="max-w-md mx-auto space-y-1.5">
        {stages.map((s, k) => (
          <div key={s} className="flex items-center gap-2.5">
            <div
              className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                k < i ? "bg-emerald-500 text-white" : k === i ? "bg-brand-500 text-white" : "bg-brand-100 text-brand-500"
              }`}
            >
              {k < i ? <CheckCircle2 className="h-3 w-3" /> : k === i ? <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-dot" /> : null}
            </div>
            <span className={`text-[13px] ${k <= i ? "text-slate-800" : "text-slate-400"}`}>{s}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const ReviewInsights = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="p-5"
  >
    <div className="text-[11px] uppercase tracking-[0.18em] text-brand-700 font-medium mb-2">
      AI-detected KPIs · pick what to include
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
      {[
        { l: "Revenue", v: "$1.24M", sel: true },
        { l: "Orders", v: "12,840", sel: true },
        { l: "AOV", v: "$96.40", sel: true },
        { l: "Refund %", v: "1.8%", sel: false },
      ].map((k) => (
        <div
          key={k.l}
          className={`rounded-xl border p-2.5 ${
            k.sel ? "bg-white border-brand-300" : "bg-white/50 border-brand-100/60 opacity-60"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-[10px] uppercase text-slate-500 tracking-wider">{k.l}</div>
            <div className={`h-3 w-3 rounded-full ${k.sel ? "bg-brand-500" : "bg-slate-300"}`} />
          </div>
          <div className={`font-display text-lg ${k.sel ? "text-slate-900" : "text-slate-400"}`}>{k.v}</div>
        </div>
      ))}
    </div>
    <div className="text-[11px] uppercase tracking-[0.18em] text-brand-700 font-medium mb-2">
      AI-recommended charts
    </div>
    <div className="space-y-1.5">
      {[
        { l: "Revenue trend by week", t: "Line", r: "Strong seasonality detected", sel: true },
        { l: "Channel mix", t: "Donut", r: "Categorical breakdown, 4 dims", sel: true },
        { l: "Top SKUs by profit", t: "Bar", r: "Long-tail distribution", sel: true },
        { l: "Refund reasons", t: "Pie", r: "Low variance — optional", sel: false },
      ].map((c) => (
        <div
          key={c.l}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl border ${
            c.sel ? "bg-white border-brand-200" : "bg-white/50 border-brand-100/40 opacity-60"
          }`}
        >
          <div className={`h-7 w-7 rounded-lg flex items-center justify-center text-[10px] font-mono ${c.sel ? "bg-brand-500 text-white" : "bg-slate-200 text-slate-500"}`}>
            {c.t.slice(0, 3)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-slate-800 truncate">{c.l}</div>
            <div className="text-[11px] text-slate-500 truncate">
              <Sparkles className="h-2.5 w-2.5 inline text-brand-500" /> {c.r}
            </div>
          </div>
          <div className={`h-3 w-3 rounded-full ${c.sel ? "bg-brand-500" : "bg-slate-300"}`} />
        </div>
      ))}
    </div>
  </motion.div>
);

const Generated = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="p-4 sm:p-5"
  >
    <div className="flex items-center gap-2 mb-3">
      <h4 className="font-display text-[16px] text-slate-900">Sales — Q3 Dashboard</h4>
      <span className="px-2 py-0.5 rounded-full bg-brand-50 border border-brand-100 text-[10px] text-brand-700 font-mono">AI-BUILT</span>
      <div className="ml-auto flex items-center gap-1 text-slate-500">
        <Filter className="h-3.5 w-3.5" />
        <RefreshCcw className="h-3.5 w-3.5" />
        <Share2 className="h-3.5 w-3.5" />
        <FileDown className="h-3.5 w-3.5" />
      </div>
    </div>
    <div className="grid grid-cols-3 gap-2">
      {[
        { l: "Revenue", v: "$1.24M", d: "+12%" },
        { l: "Orders", v: "12,840", d: "+8%" },
        { l: "AOV", v: "$96.40", d: "+3%" },
      ].map((k) => (
        <div key={k.l} className="rounded-xl bg-white border border-brand-100 p-2.5">
          <div className="text-[9px] uppercase tracking-wider text-slate-500">{k.l}</div>
          <div className="font-display text-lg text-slate-900">{k.v}</div>
          <div className="text-[10px] text-emerald-700">{k.d}</div>
        </div>
      ))}
      <div className="col-span-2 rounded-xl bg-white border border-brand-100 p-2.5">
        <div className="text-[10px] text-slate-500 mb-0.5">Revenue trend</div>
        <ResponsiveContainer width="100%" height={80}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="adA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C8623F" stopOpacity={0.5} />
                <stop offset="1" stopColor="#C8623F" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(78,36,25,0.05)" vertical={false} />
            <Area type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2} fill="url(#adA)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-xl bg-white border border-brand-100 p-2.5">
        <div className="text-[10px] text-slate-500 mb-0.5">Channel mix</div>
        <ResponsiveContainer width="100%" height={80}>
          <PieChart>
            <Pie data={pieData} dataKey="value" innerRadius={18} outerRadius={32} strokeWidth={0}>
              {pieData.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="col-span-3 rounded-xl bg-white border border-brand-100 p-2.5">
        <div className="text-[10px] text-slate-500 mb-0.5">Orders by week</div>
        <ResponsiveContainer width="100%" height={60}>
          <BarChart data={ordersData}>
            <Bar dataKey="value" fill="#D4815E" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </motion.div>
);

const CARDS = [ChooseData, AIAnalyzing, ReviewInsights, Generated];

export const AutoDashFlow = () => {
  const [step, setStep] = useAutoCycle(STEPS.length, 3600);
  const Card = CARDS[step];

  return (
    <section className="relative py-24 sm:py-32" data-testid="flow-autodash">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="h-px w-8 bg-brand-300" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
                Feature 02 · AutoDash
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05] max-w-2xl">
              The <em className="gradient-text not-italic">dashboard builds itself.</em>
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-[16px]">
            Pick your data. AI reads it, detects the KPIs that matter, picks the charts, lays it out
            in a 12-column grid. You tweak, share, embed, export.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 perspective-2000">
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:order-2"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="rounded-3xl glass-strong shadow-float overflow-hidden">
              <FrameHeader
                title="asklytics.app/dashboards/new · wizard"
                right={
                  <div className="text-[10px] font-mono text-brand-700 uppercase tracking-wider">
                    Step {step + 1} / 4
                  </div>
                }
              />
              <div className="min-h-[440px] bg-gradient-to-br from-white/60 to-cream-50/60">
                <AnimatePresence mode="wait">
                  <Card key={step} />
                </AnimatePresence>
              </div>
              <div className="px-5 py-3 border-t border-brand-100/60 bg-white/40 flex items-center gap-2">
                <LayoutDashboard className="h-3.5 w-3.5 text-brand-500" />
                <span className="text-[11px] text-slate-500 font-mono">
                  AutoDash · Choose → Analyze → Review → Generate
                </span>
                <div className="ml-auto flex gap-1">
                  {STEPS.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        i === step ? "w-8 bg-brand-500" : "w-2 bg-brand-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 lg:order-1">
            <StepRail steps={STEPS} active={step} onSelect={setStep} testIdPrefix="autodash" />
            <div className="mt-6 grid grid-cols-2 gap-2">
              {[
                { l: "Widget types", v: "12+" },
                { l: "Drag/resize grid", v: "12-col" },
                { l: "Share modes", v: "Public · QR · Embed" },
                { l: "Auto-refresh", v: "1/5/15/30m" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-white/70 border border-brand-100/60 px-3 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">{s.l}</div>
                  <div className="text-[14px] font-medium text-slate-800">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutoDashFlow;
