import React from "react";
import Backdrop from "../components/landing/Backdrop";
import Nav from "../components/landing/Nav";
import Hero from "../components/landing/Hero";
import LiveDemo from "../components/landing/LiveDemo";
import ThreeStepFlow from "../components/landing/ThreeStepFlow";
import FeatureGrid from "../components/landing/FeatureGrid";
import Showcase from "../components/landing/Showcase";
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
        <Showcase />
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
