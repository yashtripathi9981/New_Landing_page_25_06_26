import React, { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Megaphone, DollarSign, Settings, ArrowRight } from "lucide-react";

const CASES = [
  {
    key: "sales",
    icon: TrendingUp,
    title: "Sales analytics",
    sub: "For revenue & growth teams",
    desc: "Track pipeline health, deal velocity, win rates, and rep performance. Ask: “Which reps are below quota and why?”",
    samples: ["Pipeline by stage", "Top deals at risk", "Forecast next quarter"],
  },
  {
    key: "marketing",
    icon: Megaphone,
    title: "Marketing insights",
    sub: "For growth & demand",
    desc: "Attribution, channel ROI, campaign performance, cohort retention. Ask: “Which campaigns paid back fastest?”",
    samples: ["Channel ROI", "Cohort retention", "Spend efficiency"],
  },
  {
    key: "finance",
    icon: DollarSign,
    title: "Financial dashboards",
    sub: "For finance & ops",
    desc: "Live P&L, margin analysis, cash runway, forecast. Ask: “Where is margin leaking this quarter?”",
    samples: ["Live P&L", "Margin by SKU", "Cash runway"],
  },
  {
    key: "ops",
    icon: Settings,
    title: "Business decisions",
    sub: "For leadership",
    desc: "Cross-functional answers in seconds. Ask: “What changed in customer satisfaction this month?”",
    samples: ["KPI snapshot", "What-changed report", "Anomaly alerts"],
  },
];

export const UseCases = () => {
  const [active, setActive] = useState("sales");
  const current = CASES.find((c) => c.key === active);

  return (
    <section id="use-cases" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">Use cases</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            Built for every team that asks <em className="gradient-text not-italic">“why?”</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-2">
            {CASES.map((c) => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                data-testid={`use-case-tab-${c.key}`}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                  active === c.key
                    ? "bg-white/90 border-brand-300 shadow-glass"
                    : "bg-white/40 border-brand-100/40 hover:bg-white/60"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
                      active === c.key
                        ? "bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-cta"
                        : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-[20px] text-slate-900">{c.title}</h3>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          active === c.key ? "text-brand-500 translate-x-1" : "text-slate-400"
                        }`}
                      />
                    </div>
                    <p className="text-[12.5px] text-slate-500 font-mono uppercase tracking-wider mt-0.5">
                      {c.sub}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl glass-strong shadow-float p-7 sm:p-9"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white flex items-center justify-center shadow-cta">
                <current.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-slate-900">{current.title}</h3>
                <p className="text-[12px] text-slate-500 font-mono uppercase tracking-wider">{current.sub}</p>
              </div>
            </div>
            <p className="text-[16px] text-slate-700 leading-relaxed mb-6">{current.desc}</p>

            <div className="text-[11px] uppercase tracking-[0.2em] text-brand-700 font-medium mb-3">
              Try asking
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {current.samples.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-50 border border-brand-100 text-[13px] text-brand-800"
                >
                  <span className="dot bg-brand-500" />
                  {s}
                </span>
              ))}
            </div>

            {/* Mini visual */}
            <div className="rounded-2xl bg-white/80 border border-brand-100/60 p-5">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { l: "MoM growth", v: "+18%" },
                  { l: "Win rate", v: "42.3%" },
                  { l: "AOV", v: "$1,240" },
                ].map((k) => (
                  <div key={k.l}>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">{k.l}</div>
                    <div className="font-display text-2xl text-slate-900">{k.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-end gap-2 h-20">
                {[20, 38, 28, 52, 42, 64, 58, 76, 82].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-brand-600 via-brand-400 to-brand-200"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
