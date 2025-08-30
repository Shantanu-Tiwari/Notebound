import Image from "next/image";
import HeroSection from "@/components/hero-section";
import {HeroHeader} from "@/components/header";
import Features from "@/components/features";
import CallToAction from "@/components/call-to-action";
import FooterSection from "@/components/footer";

export default function Home() {
  return (
    <main>
      <HeroHeader />
      <HeroSection />
        <Features />
        <CallToAction />
        <FooterSection />
    </main>
  );
}
