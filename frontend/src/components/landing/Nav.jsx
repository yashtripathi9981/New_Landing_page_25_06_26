import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { LogoMark, Wordmark } from "./LogoMark";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto max-w-[1440px] px-4 sm:px-6 pt-4`}
      >
        <div
          className={`flex items-center justify-between rounded-full px-3 sm:px-4 py-2.5 transition-all ${
            scrolled
              ? "glass-strong shadow-glass"
              : "bg-white/40 backdrop-blur-md border border-white/40"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 pl-2" data-testid="nav-logo">
            <LogoMark className="h-7 w-7" />
            <Wordmark />
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-1.5 text-[14px] text-slate-700 hover:text-brand-700 rounded-full hover:bg-white/60 transition-colors"
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#"
              className="hidden sm:inline-flex items-center text-[14px] text-slate-700 hover:text-slate-900 px-3 py-1.5"
              data-testid="nav-sign-in-button"
            >
              Sign in
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white text-[13.5px] font-medium px-4 py-2 hover:bg-brand-700 transition-colors shadow-sm"
              data-testid="nav-start-free-button"
            >
              Start Free
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              className="md:hidden p-2 rounded-full hover:bg-white/60"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              data-testid="nav-mobile-toggle"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden mt-2 glass-strong rounded-3xl p-3 shadow-glass"
            >
              <div className="flex flex-col">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-[15px] text-slate-800 rounded-2xl hover:bg-white/70"
                    data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {l.label}
                  </a>
                ))}
                <a href="#" className="px-4 py-3 text-[15px] text-slate-800 rounded-2xl hover:bg-white/70">
                  Sign in
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default Nav;
