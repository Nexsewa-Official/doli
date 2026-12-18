import BenefitsSection from "./BenefitsSection";
import ContactSection from "./ContactSection";
import DownloadsSection from "./DownloadsSection";
import FaqSection from "./FaqSection";
import FinalCta from "./FinalCta";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";

export default function HomePage() {
  return (
    <div className="min-w-[320px] bg-paper text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <BenefitsSection />
        <DownloadsSection />
        <FaqSection />
        <ContactSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
