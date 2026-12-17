import BenefitsSection from "./components/landing/BenefitsSection";
import DownloadsSection from "./components/landing/DownloadsSection";
import FaqSection from "./components/landing/FaqSection";
import FinalCta from "./components/landing/FinalCta";
import Footer from "./components/landing/Footer";
import Header from "./components/landing/Header";
import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";

export default function App() {
  return (
    <div className="min-w-[320px] bg-[var(--paper)] font-['Poppins',sans-serif] text-[var(--ink)] antialiased">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <BenefitsSection />
        <DownloadsSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
