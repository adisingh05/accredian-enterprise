import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatsBand } from "@/components/sections/StatsBand";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { ValueProps } from "@/components/sections/ValueProps";
import { DomainSpecializations } from "@/components/sections/DomainSpecializations";
import { Testimonials } from "@/components/sections/Testimonials";
import { LeadCaptureForm } from "@/components/sections/LeadCaptureForm";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBand />
        <PartnersMarquee />
        <ValueProps />
        <DomainSpecializations />
        <Testimonials />
        <LeadCaptureForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
