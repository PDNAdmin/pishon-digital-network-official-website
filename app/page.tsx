import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import SoundFamiliar from "@/components/home/SoundFamiliar";
import Doors from "@/components/home/Doors";
import SeeItWorking from "@/components/home/SeeItWorking";
import Steps from "@/components/home/Steps";
import OurWork from "@/components/home/OurWork";
import Testimonials from "@/components/home/Testimonials";
import Questions from "@/components/home/Questions";
import FinalCTA from "@/components/home/FinalCTA";
import Industries from "@/components/home/Industries";
import Statement from "@/components/home/Statement";
import Dock from "@/components/layout/Dock";
import HomeLoader from "@/components/home/HomeLoader";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HomeLoader />
      <Nav dark scrollAway />
      <main>
        <Hero />
        <Statement />
        <Industries className="mt-0" />
        <SoundFamiliar />
        <Doors />
        <OurWork />
        <Steps />
        <SeeItWorking />
        <Testimonials />
        <Questions />
        <FinalCTA />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
