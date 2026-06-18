import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedIndustries from "@/components/TrustedIndustries";
import WhyTriviqe from "@/components/WhyTriviqe";
import Features from "@/components/Features";
import Industries from "@/components/Industries";
import ComparisonTable from "@/components/ComparisonTable";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedIndustries />
      <WhyTriviqe />
      <Features />
      <Industries />
      <ComparisonTable />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}