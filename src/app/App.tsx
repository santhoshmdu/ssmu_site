import { HeroSection } from "./components/HeroSection";
import { WhyWeExist } from "./components/WhyWeExist";
import { ProblemSolution } from "./components/ProblemSolution";
import { ServicesSection } from "./components/ServicesSection";
import { HowItWorks } from "./components/HowItWorks";
import { BookingWizard } from "./components/BookingWizard";
import { TechDashboard } from "./components/TechDashboard";
import { ChennaiSection } from "./components/ChennaiSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { EmergencyStrip } from "./components/EmergencyStrip";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { LanguageProvider } from "./contexts/LanguageContext";
import { LanguageToggle } from "./components/LanguageToggle";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
        <LanguageToggle />
        {/* Hero Section with Logo and Cinematic Background */}
        <HeroSection />

        {/* Emotional Story Section */}
        <WhyWeExist />

        {/* Problem → Solution Transition */}
        <ProblemSolution />

        {/* Premium Service Cards */}
        <ServicesSection />

        {/* How It Works Flow */}
        <HowItWorks />

        {/* Smart Booking Experience */}
        <BookingWizard />

        {/* Tech-Enabled Care Dashboard */}
        <TechDashboard />

        {/* Chennai Rooted Section */}
        <ChennaiSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Emergency Strip */}
        <EmergencyStrip />

        {/* FAQ Section */}
        <FAQSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />

        {/* Scroll to Top Button */}
        <ScrollToTop />
      </div>
    </LanguageProvider>
  );
}
