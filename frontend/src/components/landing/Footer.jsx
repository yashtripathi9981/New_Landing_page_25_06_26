import React from "react";
import { LogoMark, Wordmark } from "./LogoMark";

const cols = [
  {
    title: "Product",
    items: ["Ask Your Data", "AutoDash", "AI Reports", "Semantic Layer", "Smart Forms", "SQL Editor"],
  },
  {
    title: "Solutions",
    items: ["Sales analytics", "Marketing insights", "Financial dashboards", "Operations", "Founders"],
  },
  {
    title: "Alternatives",
    items: ["vs Tableau", "vs Power BI", "vs Looker", "vs Metabase", "vs ChatGPT for SQL"],
  },
  {
    title: "Get started",
    items: ["Sign up free", "Sign in", "Pricing", "Book a demo"],
  },
  {
    title: "Legal",
    items: ["Privacy", "Terms", "Security", "DPA"],
  },
];

export const Footer = () => {
  return (
    <footer className="relative pt-20 pb-12">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <LogoMark className="h-8 w-8" />
              <Wordmark className="text-[24px]" />
            </div>
            <p className="text-[14.5px] text-slate-600 leading-relaxed max-w-sm">
              Conversational AI analytics for modern teams. Ask in plain English. Get
              answers, charts and narratives — instantly.
            </p>
            <div className="mt-5 text-[12.5px] text-slate-500">
              <a href="mailto:hello@asklytics.app" className="hover:text-brand-700">
                hello@asklytics.app
              </a>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-700 mb-3">
                  {c.title}
                </h4>
                <ul className="space-y-2">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#" className="text-[13.5px] text-slate-600 hover:text-slate-900">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-brand-100/60 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-slate-500">
          <div>© {new Date().getFullYear()} Asklytics — All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="dot bg-emerald-500 animate-pulse-dot" /> All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
