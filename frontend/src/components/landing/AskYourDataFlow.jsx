import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Table2,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Eye,
  FileSpreadsheet,
  Plug,
  Send,
  BarChart3,
  Code2,
  Download,
} from "lucide-react";

/* ============================================================
   SECTION 1 — ASK YOUR DATA (NLQ Chat)
   3D coded walkthrough: data source pick → ask → stream → answer
   ============================================================ */

const STEPS = [
  { key: "source", title: "Pick a data source", desc: "Files or live database connection." },
  { key: "ask", title: "Ask in plain English", desc: "Type a question. Drop in semantic metrics." },
  { key: "stream", title: "AI inspects · writes SQL · streams", desc: "Verified SQL runs live." },
  { key: "answer", title: "Read · chart · download · follow up", desc: "Toggle chart/table, export PDF/CSV." },
];

const useAutoCycle = (n, ms = 3000) => {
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
  return [i, setManual, paused];
};

const FrameHeader = ({ title }) => (
  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-brand-100/60 bg-white/60">
    <span className="h-2.5 w-2.5 rounded-full bg-brand-300" />
    <span className="h-2.5 w-2.5 rounded-full bg-brand-200" />
    <span className="h-2.5 w-2.5 rounded-full bg-brand-100" />
    <div className="ml-3 px-3 py-0.5 rounded-full bg-white/70 border border-brand-100 text-[11px] font-mono text-slate-500">
      {title}
    </div>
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
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="flex-1 min-w-0">
              <div
                className={`text-[14px] font-medium leading-tight ${
                  isActive ? "text-slate-900" : "text-slate-700"
                }`}
              >
                {s.title}
              </div>
              <div className="text-[12.5px] text-slate-500 mt-0.5">{s.desc}</div>
            </div>
            {isActive && (
              <ChevronRight className="h-4 w-4 text-brand-500 shrink-0" />
            )}
          </div>
          {isActive && (
            <motion.div
              layoutId={`${testIdPrefix}-progress`}
              className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-500 to-brand-400 rounded-r"
            />
          )}
        </button>
      );
    })}
  </div>
);

/* ----------- 4 inner mock cards for chat flow ----------- */

const SourcePicker = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
    className="p-5"
  >
    <div className="flex items-center justify-between mb-3">
      <div className="text-[12px] font-mono uppercase tracking-wider text-brand-700">My Files · 3</div>
      <button className="text-[11px] rounded-full bg-brand-50 border border-brand-100 px-2.5 py-1 text-brand-700">
        + Upload
      </button>
    </div>
    {[
      { name: "sales_2025.csv", rows: "412,084", cols: 24, sel: true },
      { name: "ad_spend_q3.xlsx", rows: "1,820", cols: 11, sel: false },
      { name: "customers.parquet", rows: "84,210", cols: 18, sel: false },
    ].map((f, i) => (
      <motion.div
        key={f.name}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.06 }}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border mb-1.5 ${
          f.sel ? "bg-brand-50/80 border-brand-300" : "bg-white/80 border-brand-100/60"
        }`}
      >
        <FileSpreadsheet className={`h-4 w-4 ${f.sel ? "text-brand-700" : "text-slate-400"}`} />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] text-slate-800 font-mono truncate">{f.name}</div>
          <div className="text-[11px] text-slate-500">{f.rows} rows · {f.cols} cols</div>
        </div>
        {f.sel ? (
          <span className="px-2 py-0.5 rounded-full bg-brand-500 text-white text-[10.5px] font-medium">SELECTED</span>
        ) : (
          <Eye className="h-3.5 w-3.5 text-slate-400" />
        )}
      </motion.div>
    ))}
    <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
      <Plug className="h-3 w-3 text-brand-500" />
      Or use a connected database: <span className="font-mono text-brand-700">orders_db</span>
    </div>
  </motion.div>
);

const AskInput = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
    className="p-5"
  >
    <div className="rounded-2xl bg-white/80 border border-brand-200 p-3 shadow-sm">
      <div className="flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-brand-500 mt-1" />
        <div className="flex-1 text-[14px] text-slate-800 font-mono leading-relaxed">
          Profit by product last quarter
          <span className="text-brand-500 animate-blink">|</span>
        </div>
        <button className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
          <Send className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mt-3 pt-3 border-t border-brand-100/60 flex flex-wrap gap-1.5">
        <span className="text-[10.5px] uppercase tracking-wider text-brand-700 font-mono">Semantic metrics:</span>
        {["Total Revenue", "AOV", "Active Customers"].map((m) => (
          <span key={m} className="px-2 py-0.5 rounded-full bg-brand-50 border border-brand-100 text-[11px] text-brand-800">
            {m}
          </span>
        ))}
      </div>
    </div>
    <div className="mt-3 text-[11.5px] text-slate-500">
      Press <kbd className="px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 font-mono text-[10px]">↵</kbd> to send · <kbd className="px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 font-mono text-[10px]">⇧↵</kbd> newline
    </div>
  </motion.div>
);

const Streaming = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
    className="p-5"
  >
    <div className="flex items-center gap-2 text-[11.5px] font-mono text-brand-700 mb-3">
      <Sparkles className="h-3 w-3" />
      Inspecting schema · writing SQL…
      <span className="ml-1 flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" style={{ animationDelay: "0.15s" }} />
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" style={{ animationDelay: "0.3s" }} />
      </span>
      <span className="ml-auto text-[10.5px] text-slate-400">Stop ◼</span>
    </div>
    <div className="rounded-xl bg-slate-900 p-3.5 font-mono text-[12px] leading-relaxed text-slate-100">
      <div><span className="text-brand-300">SELECT</span> product, <span className="text-amber-300">SUM</span>(profit) <span className="text-brand-300">AS</span> profit</div>
      <div><span className="text-brand-300">FROM</span> orders</div>
      <div><span className="text-brand-300">WHERE</span> order_date {">="} <span className="text-emerald-300">&apos;2025-07-01&apos;</span></div>
      <div><span className="text-brand-300">GROUP BY</span> product</div>
      <div><span className="text-brand-300">ORDER BY</span> profit <span className="text-brand-300">DESC</span><span className="text-brand-500 animate-blink">▎</span></div>
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px]">
      {[
        { l: "Inspecting schema", done: true },
        { l: "Writing SQL", done: true },
        { l: "Running", done: false },
        { l: "Rendering chart", done: false },
      ].map((s) => (
        <span
          key={s.l}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${
            s.done
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-brand-50 border-brand-100 text-brand-700"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${s.done ? "bg-emerald-500" : "bg-brand-500 animate-pulse-dot"}`} />
          {s.l}
        </span>
      ))}
    </div>
  </motion.div>
);

const AnswerCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
    className="p-5"
  >
    <div className="flex items-center gap-2 text-[11.5px] font-mono text-brand-700 mb-2">
      <Sparkles className="h-3 w-3" /> Done · 2.4s · 6 rows
    </div>
    <h4 className="font-display text-[20px] text-slate-900 leading-tight mb-2">
      Aurora Mug leads Q3 profit at $48.2K
    </h4>
    <p className="text-[13px] text-slate-700 leading-relaxed">
      Top 3 SKUs drive 64% of category profit. Aurora Mug is up <span className="text-brand-700 font-semibold">+22% QoQ</span>.
    </p>
    <div className="mt-3 flex items-center gap-1.5 text-[11px]">
      <button className="px-2 py-0.5 rounded-md bg-brand-100 text-brand-700 font-medium">Chart</button>
      <button className="px-2 py-0.5 rounded-md text-slate-500">Table</button>
      <button className="px-2 py-0.5 rounded-md text-slate-500"><Code2 className="h-3 w-3 inline" /> SQL</button>
      <span className="ml-auto inline-flex items-center gap-1 text-slate-500"><Download className="h-3 w-3" /> PDF · CSV</span>
    </div>
    <div className="mt-2 flex items-end gap-1.5 h-20">
      {[100, 82, 65, 56, 44, 36].map((h, i) => (
        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-300" style={{ height: `${h}%` }} />
      ))}
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      <span className="text-[10.5px] uppercase tracking-wider text-brand-700 font-mono">Follow-ups:</span>
      {["Why Aurora?", "Compare to Q2", "Forecast Q4"].map((s) => (
        <span key={s} className="px-2.5 py-0.5 rounded-full bg-white border border-brand-200 text-[11px] text-brand-800 hover:bg-brand-50 cursor-pointer">
          {s}
        </span>
      ))}
    </div>
  </motion.div>
);

const CARDS = [SourcePicker, AskInput, Streaming, AnswerCard];

export const AskYourDataFlow = () => {
  const [step, setStep, paused] = useAutoCycle(STEPS.length, 3400);
  const Card = CARDS[step];
  return (
    <section className="relative py-24 sm:py-32" data-testid="flow-ask-your-data">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="h-px w-8 bg-brand-300" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
                Feature 01 · Ask Your Data
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05] max-w-2xl">
              A <em className="gradient-text not-italic">conversational AI agent</em> for your private data.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-[16px]">
            Plain English in, verified SQL + chart + narrative out. The whole 6-step flow your team
            does every day, in one screen.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 perspective-2000">
          <div className="lg:col-span-5">
            <StepRail
              steps={STEPS}
              active={step}
              onSelect={setStep}
              testIdPrefix="ask"
            />
            <div className="mt-6 flex items-center gap-2 text-[12px] text-slate-500">
              <span className={`dot ${paused ? "bg-slate-400" : "bg-emerald-500 animate-pulse-dot"}`} />
              {paused ? "Paused · click a step to switch" : "Auto-cycling · click a step to pause"}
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
              <FrameHeader title="asklytics.app/chat · workspace · sales_2025.csv" />
              <div className="min-h-[420px] bg-gradient-to-br from-white/60 to-cream-50/60">
                <AnimatePresence mode="wait">
                  <Card key={step} />
                </AnimatePresence>
              </div>
              <div className="px-5 py-3 border-t border-brand-100/60 bg-white/40 flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5 text-brand-500" />
                <span className="text-[11px] text-slate-500 font-mono">
                  session · auto-saved · {step + 1}/4 step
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

export default AskYourDataFlow;
