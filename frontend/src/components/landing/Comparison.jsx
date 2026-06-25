import React from "react";
import { motion } from "framer-motion";
import { Check, X, Sparkles } from "lucide-react";

const ROWS = [
  { f: "Time to first answer", a: "30 seconds", t: "Days — analyst queue" },
  { f: "Skill required", a: "Plain English", t: "SQL + BI + Spreadsheets" },
  { f: "Chart selection", a: "AI-picked, correct axes", t: "Manual configuration" },
  { f: "Setup", a: "Connect & ask in 2 min", t: "Weeks of modeling" },
  { f: "Explanations", a: "Narrative + sources", t: "Charts only" },
  { f: "Cost to start", a: "Free, no credit card", t: "$$ + license + training" },
];

export const Comparison = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">Comparison</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            Asklytics vs <em className="gradient-text not-italic">Traditional BI</em>
          </h2>
          <p className="text-slate-600 mt-4 max-w-xl mx-auto">
            Built for the question, not the dashboard. Replace Tableau / Power BI / Looker for the
            80% of questions that don&apos;t need a full BI stack.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl glass-strong shadow-float overflow-hidden"
          data-testid="comparison-table"
        >
          <div className="hidden sm:grid grid-cols-3 border-b border-brand-100/60 bg-gradient-to-r from-cream-50 to-brand-50/30">
            <div className="px-5 sm:px-6 py-5 text-[12px] uppercase tracking-[0.18em] text-slate-500 font-medium">
              Feature
            </div>
            <div className="px-5 sm:px-6 py-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 text-white text-[12px] px-3 py-1 shadow-cta">
                <Sparkles className="h-3 w-3" /> Asklytics
              </div>
            </div>
            <div className="px-5 sm:px-6 py-5 text-[14px] text-slate-600">Tableau · Power BI · Looker</div>
          </div>
          {ROWS.map((row, i) => (
            <motion.div
              key={row.f}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`grid grid-cols-1 sm:grid-cols-3 items-start sm:items-center ${i !== ROWS.length - 1 ? "border-b border-brand-100/40" : ""}`}
            >
              <div className="px-5 sm:px-6 pt-5 pb-2 sm:py-5 text-[14.5px] font-medium text-slate-800">
                {row.f}
              </div>
              <div className="px-5 sm:px-6 py-2 sm:py-5 flex items-center gap-2 text-[14.5px] text-slate-900">
                <span className="h-5 w-5 rounded-full bg-brand-500/15 flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-brand-700" />
                </span>
                <span className="sm:hidden text-[10px] uppercase tracking-wider text-brand-700 mr-1">Asklytics:</span>
                {row.a}
              </div>
              <div className="px-5 sm:px-6 pt-2 pb-5 sm:py-5 flex items-center gap-2 text-[14.5px] text-slate-500">
                <span className="h-5 w-5 rounded-full bg-slate-200/70 flex items-center justify-center shrink-0">
                  <X className="h-3 w-3 text-slate-500" />
                </span>
                <span className="sm:hidden text-[10px] uppercase tracking-wider text-slate-500 mr-1">Traditional:</span>
                {row.t}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;
