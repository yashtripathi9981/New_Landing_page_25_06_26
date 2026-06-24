import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need to know SQL to use Asklytics?",
    a: "No. Ask in plain English; Asklytics writes verified SQL behind the scenes. You can review it, edit it, or save it as a reusable metric — but you never have to.",
  },
  {
    q: "Which databases and file formats are supported?",
    a: "Files: CSV, XLSX, XLS, JSON, Parquet. Databases: PostgreSQL, MySQL, Supabase, SQL Server, Vertica, Snowflake, BigQuery and Redshift. Read-only by default with optional SSL.",
  },
  {
    q: "Is my data secure? Will you train AI on it?",
    a: "Your data is encrypted in transit (TLS 1.3) and at rest (AES-256). We never train AI on your data. For maximum privacy, use the Private AI option to run everything on a local Ollama instance.",
  },
  {
    q: "How accurate is the SQL Asklytics generates?",
    a: "Asklytics inspects your schema first, then generates SQL that's syntactically validated for your engine. Every answer shows the SQL it ran so you can audit, edit and reuse.",
  },
  {
    q: "Can I share answers and dashboards with my team?",
    a: "Yes. Generate AI reports (PDF/HTML/DOCX) with public share links. Publish AutoDash dashboards with embed codes and QR. Invite teammates with Owner / Admin / Editor / Viewer roles.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes — 10 lifetime AI queries, one dataset, files up to 5MB. No credit card. Upgrade to Pro for unlimited queries.",
  },
  {
    q: "Can it forecast and predict?",
    a: "Yes — advanced analytics includes forecasting, correlation, outlier detection, predict (target + features) and clustering, all from the same chat workspace.",
  },
  {
    q: "Can I use Asklytics with my own LLM?",
    a: "Pro and above can switch the AI provider to Cloud (Gemini / Anthropic / OpenAI / Groq) or to a self-hosted Ollama instance for fully private inference.",
  },
];

export const HomeFaq = () => {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">FAQ</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            Frequently asked <em className="gradient-text not-italic">questions</em>.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl glass-strong shadow-glass p-2 sm:p-3"
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-brand-100/50 last:border-0"
                data-testid={`faq-accordion-item-${i}`}
              >
                <AccordionTrigger className="px-4 sm:px-5 py-5 text-left hover:no-underline text-[15.5px] font-medium text-slate-900">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="px-4 sm:px-5 pb-5 text-[14.5px] text-slate-600 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeFaq;
