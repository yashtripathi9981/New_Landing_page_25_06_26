import React from "react";
import Backdrop from "../components/landing/Backdrop";
import Nav from "../components/landing/Nav";
import Hero from "../components/landing/Hero";
import LiveDemo from "../components/landing/LiveDemo";
import ThreeStepFlow from "../components/landing/ThreeStepFlow";
import FeatureGrid from "../components/landing/FeatureGrid";
import AskYourDataFlow from "../components/landing/AskYourDataFlow";
import AutoDashFlow from "../components/landing/AutoDashFlow";
import SmartFormsFlow from "../components/landing/SmartFormsFlow";
import UseCases from "../components/landing/UseCases";
import Comparison from "../components/landing/Comparison";
import Security from "../components/landing/Security";
import Pricing from "../components/landing/Pricing";
import HomeFaq from "../components/landing/HomeFaq";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";

const Landing = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip" data-testid="landing-page">
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <LiveDemo />
        <ThreeStepFlow />
        <FeatureGrid />
        {/* Deep, 3D walkthroughs of the 3 flagship features */}
        <AskYourDataFlow />
        <AutoDashFlow />
        <SmartFormsFlow />
        <UseCases />
        <Comparison />
        <Security />
        <Pricing />
        <HomeFaq />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
