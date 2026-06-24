import React from "react";

export const LogoMark = ({ className = "h-7 w-7" }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
    <defs>
      <linearGradient id="lgmark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#C8623F" />
        <stop offset="1" stopColor="#E0A488" />
      </linearGradient>
    </defs>
    <path
      d="M20 3.5L33.5 11.25v17.5L20 36.5 6.5 28.75v-17.5L20 3.5z"
      fill="url(#lgmark)"
      stroke="#8F3E27"
      strokeWidth="0.8"
    />
    <path
      d="M14.5 25.5l4-12 4 12m-6.5-4h5"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="27.5" cy="24" r="2" fill="white" />
  </svg>
);

export const Wordmark = ({ className = "" }) => (
  <span className={`font-display text-[22px] tracking-tight text-slate-900 ${className}`}>
    Asklytics
  </span>
);

export default LogoMark;
