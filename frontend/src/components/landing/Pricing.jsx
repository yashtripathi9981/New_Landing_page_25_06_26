import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    desc: "Try it on your data, no credit card.",
    cta: "Start Free",
    features: [
      "10 AI queries / lifetime",
      "1 dataset connection",
      "Up to 5MB files",
      "Community support",
    ],
  },
  {
    name: "Pro",
    monthly: 29,
    annual: 23,
    desc: "For individuals & power analysts.",
    cta: "Start 14-day trial",
    popular: true,
    features: [
      "Unlimited AI queries",
      "Unlimited datasets & connections",
      "AutoDash dashboards",
      "AI reports (PDF/HTML/DOCX)",
      "Email + chat support",
    ],
  },
  {
    name: "Team",
    monthly: 99,
    annual: 79,
    desc: "For teams of 5–25 collaborators.",
    cta: "Start trial",
    features: [
      "Everything in Pro",
      "Up to 10 seats",
      "Workspace + RBAC",
      "Smart Forms + Alerts",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    custom: true,
    desc: "SSO, audit logs, private AI, custom volume.",
    cta: "Contact sales",
    features: [
      "Everything in Team",
      "SSO / SAML",
      "Private AI (Ollama)",
      "Custom volume & SLAs",
      "Dedicated CSM",
    ],
  },
];

export const Pricing = () => {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">Pricing</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            Simple, <em className="gradient-text not-italic">transparent</em> pricing.
          </h2>
          <p className="text-slate-600 mt-4">No surprises. No per-seat gotchas. Cancel anytime.</p>

          <div className="inline-flex items-center gap-1 mt-7 p-1 rounded-full bg-white/70 border border-brand-100">
            <button
              onClick={() => setAnnual(false)}
              data-testid="pricing-toggle-monthly"
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                !annual ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              data-testid="pricing-toggle-annual"
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all flex items-center gap-1.5 ${
                annual ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${annual ? "bg-brand-500/30 text-brand-100" : "bg-brand-100 text-brand-700"}`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-5">
          {PLANS.map((p, i) => {
            const price = p.custom ? null : annual ? p.annual : p.monthly;
            const isPopular = p.popular;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col ${
                  isPopular
                    ? "glass-strong border-2 border-brand-400 shadow-float lg:-translate-y-3"
                    : "glass-strong shadow-glass border border-brand-100/60"
                }`}
                data-testid={`pricing-${p.name.toLowerCase()}-tier`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-400 text-white text-[11px] font-medium px-3 py-1 shadow-cta">
                    <Sparkles className="h-3 w-3" /> MOST POPULAR
                  </div>
                )}
                <div className="font-display text-[22px] text-slate-900">{p.name}</div>
                <p className="text-[13.5px] text-slate-600 mt-1 min-h-[40px]">{p.desc}</p>

                <div className="mt-5 mb-5">
                  {p.custom ? (
                    <div className="font-display text-4xl text-slate-900">Custom</div>
                  ) : (
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-5xl tracking-tight text-slate-900">${price}</span>
                      <span className="text-[13px] text-slate-500">/ month{annual && price > 0 ? ", billed annually" : ""}</span>
                    </div>
                  )}
                </div>

                <a
                  href="#cta"
                  className={`group inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[14px] font-medium transition-all ${
                    isPopular
                      ? "bg-slate-900 text-white hover:bg-brand-700 shadow-cta"
                      : "bg-white border border-brand-200 text-slate-900 hover:border-brand-400 hover:text-brand-700"
                  }`}
                  data-testid={`pricing-cta-${p.name.toLowerCase()}`}
                >
                  {p.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>

                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13.5px] text-slate-700">
                      <span className="h-4 w-4 rounded-full bg-brand-500/15 flex items-center justify-center mt-0.5 shrink-0">
                        <Check className="h-2.5 w-2.5 text-brand-700" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
