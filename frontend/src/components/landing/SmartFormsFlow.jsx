import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardList,
  Send,
  BellRing,
  Sparkles,
  Star,
  ChevronRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, CartesianGrid } from "recharts";

/* ============================================================
   SECTION 3 — SMART FORMS
   Walkthrough: Build → Collect → Live dashboard + AI insight → Alerts
   ============================================================ */

const STEPS = [
  { key: "build", title: "Build", desc: "Drag fields. Pick analytics role per field." },
  { key: "collect", title: "Collect", desc: "Public link, QR, embed. Offline-safe." },
  { key: "dash", title: "Live dashboard", desc: "Auto KPIs, trends, breakdowns, AI insight." },
  { key: "alerts", title: "Alerts", desc: "Threshold rules · Email/WhatsApp/in-app." },
];

const useAutoCycle = (n, ms = 3500) => {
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

const trend = [
  { name: "Mon", value: 8 },
  { name: "Tue", value: 16 },
  { name: "Wed", value: 12 },
  { name: "Thu", value: 24 },
  { name: "Fri", value: 32 },
  { name: "Sat", value: 28 },
  { name: "Sun", value: 38 },
];

/* ----- Inner mocks ----- */

const Build = () => (
  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-4 sm:p-5 grid grid-cols-12 gap-3">
    <div className="col-span-4 rounded-2xl bg-white/80 border border-brand-100 p-3">
      <div className="text-[10px] uppercase tracking-wider text-brand-700 font-medium mb-2">Field palette</div>
      <div className="grid grid-cols-2 gap-1.5">
        {["Text", "Number", "Email", "Yes/No", "Rating", "Date", "Dropdown", "Phone"].map((f) => (
          <div key={f} className="rounded-md bg-brand-50/70 border border-brand-100 text-[11px] text-brand-800 px-2 py-1 text-center font-mono">
            {f}
          </div>
        ))}
      </div>
    </div>
    <div className="col-span-8 rounded-2xl bg-white/90 border border-brand-100 p-4">
      <div className="text-[10px] uppercase tracking-wider text-brand-700 font-medium mb-2">
        Customer satisfaction — Q3
      </div>
      <div className="space-y-2.5">
        <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-2.5">
          <div className="flex items-center justify-between">
            <div className="text-[12px] text-slate-700">Customer name</div>
            <span className="text-[10px] font-mono uppercase text-brand-700 bg-white px-1.5 py-0.5 rounded border border-brand-100">
              Dimension
            </span>
          </div>
        </div>
        <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-2.5">
          <div className="flex items-center justify-between">
            <div className="text-[12px] text-slate-700">Rating (1–5)</div>
            <span className="text-[10px] font-mono uppercase text-brand-700 bg-white px-1.5 py-0.5 rounded border border-brand-100">
              Metric · AVG
            </span>
          </div>
          <div className="mt-1.5 flex gap-1 text-brand-500">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-2.5">
          <div className="flex items-center justify-between">
            <div className="text-[12px] text-slate-700">Order value</div>
            <span className="text-[10px] font-mono uppercase text-brand-700 bg-white px-1.5 py-0.5 rounded border border-brand-100">
              Metric · SUM
            </span>
          </div>
        </div>
        <div className="rounded-lg border border-dashed border-brand-300 bg-white/60 p-2.5 text-[11px] text-brand-700 font-mono text-center">
          + Drop field here
        </div>
      </div>
    </div>
  </motion.div>
);

const Collect = () => (
  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-5">
    <div className="grid grid-cols-12 gap-3">
      <div className="col-span-5 rounded-2xl bg-white/90 border border-brand-100 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] uppercase tracking-wider text-brand-700">Public link</div>
          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">LIVE</span>
        </div>
        <div className="flex items-center gap-2 bg-cream-100 border border-brand-100 rounded-lg px-2 py-1.5 text-[11px] font-mono text-slate-700 mb-3">
          asklytics.app/f/csat-q3
        </div>
        {/* QR mock */}
        <div className="grid grid-cols-8 gap-0.5 w-fit mx-auto mb-3">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-[1px] ${Math.random() > 0.45 ? "bg-slate-900" : "bg-transparent"}`}
            />
          ))}
        </div>
        <div className="text-[10.5px] text-center text-slate-500">Scan to fill · or embed iframe</div>
      </div>
      <div className="col-span-7 rounded-2xl bg-white/90 border border-brand-100 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] uppercase tracking-wider text-brand-700">Live submission</div>
          <span className="text-[10px] text-slate-500 font-mono">just now</span>
        </div>
        <div className="rounded-lg bg-brand-50/40 border border-brand-100 p-2.5 mb-2">
          <div className="text-[11px] text-slate-500">Customer name</div>
          <div className="text-[13px] text-slate-800">Alex Rivera</div>
        </div>
        <div className="rounded-lg bg-brand-50/40 border border-brand-100 p-2.5 mb-2">
          <div className="text-[11px] text-slate-500">Rating</div>
          <div className="flex items-center gap-1 mt-0.5 text-brand-500">
            {[1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-3.5 w-3.5 fill-current" />
            ))}
            <Star className="h-3.5 w-3.5 text-brand-200" />
          </div>
        </div>
        <div className="rounded-lg bg-brand-50/40 border border-brand-100 p-2.5">
          <div className="text-[11px] text-slate-500">Order value</div>
          <div className="text-[13px] text-slate-800 font-mono">$248.00</div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" /> Saved · synced to dataset · alerts evaluated
        </div>
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => (
  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-4 sm:p-5">
    <div className="grid grid-cols-12 gap-2">
      {[
        { l: "Submissions", v: "1,284", d: "+12 today" },
        { l: "Avg rating", v: "4.6 ★", d: "↑ 0.3 vs last wk" },
        { l: "Order value", v: "$184K", d: "+8.2%" },
      ].map((k) => (
        <div key={k.l} className="col-span-4 rounded-xl bg-white border border-brand-100 p-2.5">
          <div className="text-[9.5px] uppercase tracking-wider text-slate-500">{k.l}</div>
          <div className="font-display text-lg text-slate-900">{k.v}</div>
          <div className="text-[10px] text-emerald-700">{k.d}</div>
        </div>
      ))}
      <div className="col-span-7 rounded-xl bg-white border border-brand-100 p-2.5">
        <div className="text-[10px] text-slate-500 mb-0.5">Submissions / day</div>
        <ResponsiveContainer width="100%" height={70}>
          <AreaChart data={trend}>
            <defs>
              <linearGradient id="sfA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C8623F" stopOpacity={0.5} />
                <stop offset="1" stopColor="#C8623F" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(78,36,25,0.05)" vertical={false} />
            <Area type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2} fill="url(#sfA)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="col-span-5 rounded-xl bg-white border border-brand-100 p-2.5">
        <div className="text-[10px] text-slate-500 mb-0.5">Rating distribution</div>
        <ResponsiveContainer width="100%" height={70}>
          <BarChart data={[{n:"1★",v:18},{n:"2★",v:24},{n:"3★",v:62},{n:"4★",v:248},{n:"5★",v:412}]}>
            <Bar dataKey="v" fill="#D4815E" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="col-span-12 rounded-xl bg-gradient-to-br from-brand-50 to-white border border-brand-200 p-3">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-brand-700 mb-1">
          <Sparkles className="h-3 w-3" /> AI insight · live
        </div>
        <p className="text-[13px] text-slate-800 leading-relaxed">
          Ratings dropped <span className="font-semibold text-brand-700">−0.4★</span> on Thursday after the Aurora Mug
          shipment delay — concentrated in West Coast ZIPs. Recommend proactive outreach to the 18 customers in
          that segment.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Why Thursday?", "Show affected customers", "Trend by region"].map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-full bg-white border border-brand-200 text-[10.5px] text-brand-800">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const Alerts = () => (
  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-5">
    <div className="text-[10px] uppercase tracking-[0.18em] text-brand-700 font-medium mb-3">
      Active alert rules
    </div>
    <div className="space-y-2 mb-4">
      {[
        { rule: "Avg rating falls below 4.0 / day", sev: "critical", on: true, fired: 2 },
        { rule: "Submissions exceed 50 / day", sev: "info", on: true, fired: 4 },
        { rule: "% change in NPS > 15% / week", sev: "warning", on: true, fired: 1, ai: true },
      ].map((a) => (
        <div key={a.rule} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white border border-brand-100">
          <BellRing className={`h-4 w-4 ${
            a.sev === "critical" ? "text-red-600" :
            a.sev === "warning" ? "text-amber-600" : "text-brand-600"
          }`} />
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-slate-800 truncate">{a.rule}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`text-[9.5px] uppercase font-mono px-1.5 rounded ${
                a.sev === "critical" ? "bg-red-50 text-red-700" :
                a.sev === "warning" ? "bg-amber-50 text-amber-700" : "bg-brand-50 text-brand-700"
              }`}>{a.sev}</span>
              {a.ai && (
                <span className="text-[9.5px] uppercase font-mono px-1.5 rounded bg-gradient-to-r from-brand-500 to-brand-400 text-white">
                  AI suggested
                </span>
              )}
              <span className="text-[10.5px] text-slate-500">· {a.fired} fired</span>
            </div>
          </div>
          <span className={`h-4 w-7 rounded-full ${a.on ? "bg-brand-500" : "bg-slate-300"} relative`}>
            <span className={`absolute top-0.5 ${a.on ? "right-0.5" : "left-0.5"} h-3 w-3 rounded-full bg-white`} />
          </span>
        </div>
      ))}
    </div>
    <div className="text-[10px] uppercase tracking-[0.18em] text-brand-700 font-medium mb-2">Notify via</div>
    <div className="flex flex-wrap gap-2 mb-3">
      {[
        { i: Mail, l: "Email" },
        { i: MessageCircle, l: "WhatsApp" },
        { i: Smartphone, l: "In-app" },
      ].map((c) => (
        <span key={c.l} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-brand-200 text-[12px] text-slate-800">
          <c.i className="h-3.5 w-3.5 text-brand-500" /> {c.l}
        </span>
      ))}
    </div>
    <div className="rounded-xl bg-gradient-to-br from-cream-100 to-brand-50 border border-brand-200 p-3 flex items-start gap-2.5">
      <Sparkles className="h-4 w-4 text-brand-700 mt-0.5" />
      <div className="flex-1">
        <div className="text-[12.5px] text-slate-800">
          <span className="font-medium">CRITICAL · Aurora Mug ratings dropped to 3.8</span> — 4 of 6 recent reviews mention shipping.
        </div>
        <div className="text-[10.5px] text-slate-500 mt-0.5">Sent to alex@team · 2 min ago</div>
      </div>
    </div>
  </motion.div>
);

const CARDS = [Build, Collect, Dashboard, Alerts];

export const SmartFormsFlow = () => {
  const [step, setStep] = useAutoCycle(STEPS.length, 3800);
  const Card = CARDS[step];
  return (
    <section className="relative py-24 sm:py-32" data-testid="flow-smart-forms">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="h-px w-8 bg-brand-300" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
                Feature 03 · Smart Forms
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05] max-w-2xl">
              Collect data. Get a <em className="gradient-text not-italic">live dashboard</em> for free.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-[16px]">
            Build a form, share a link or QR. Every submission auto-syncs to a dataset that powers
            a KPI dashboard, AI insights, NLQ chat, and threshold alerts on Email / WhatsApp / in-app.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 perspective-2000">
          <div className="lg:col-span-5">
            <StepRail steps={STEPS} active={step} onSelect={setStep} testIdPrefix="forms" />
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                { l: "Field types", v: "17" },
                { l: "Channels", v: "3" },
                { l: "Setup", v: "< 2 min" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-white/70 border border-brand-100/60 px-3 py-2.5 text-center">
                  <div className="font-display text-lg text-brand-700">{s.v}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="rounded-3xl glass-strong shadow-float overflow-hidden">
              <FrameHeader
                title="asklytics.app/forms/csat-q3 · live"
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
                <ClipboardList className="h-3.5 w-3.5 text-brand-500" />
                <span className="text-[11px] text-slate-500 font-mono">
                  Smart Forms · Build → Collect → Dashboard → Alerts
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
        </div>
      </div>
    </section>
  );
};

export default SmartFormsFlow;
