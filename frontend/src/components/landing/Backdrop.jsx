import React from "react";

export const Backdrop = () => (
  <>
    <div className="fixed inset-0 -z-30 cream-bg" aria-hidden />
    <div className="fixed inset-0 -z-20 hero-grid opacity-60" aria-hidden />
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      <div className="tint-orb" style={{ top: "-10%", left: "-8%", width: 520, height: 520, background: "#F6E4DA" }} />
      <div className="tint-orb" style={{ top: "10%", right: "-12%", width: 620, height: 620, background: "#ECC7B6", opacity: 0.45 }} />
      <div className="tint-orb" style={{ top: "55%", left: "20%", width: 480, height: 480, background: "#E0A488", opacity: 0.32 }} />
      <div className="tint-orb" style={{ bottom: "-15%", right: "10%", width: 560, height: 560, background: "#FBF4F0", opacity: 0.6 }} />
    </div>
  </>
);

export default Backdrop;
