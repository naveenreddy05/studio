import Navigation from '@/components/landing/navigation';
import Hero from '@/components/landing/hero';
import TrustGap from '@/components/landing/trust-gap';
import HowItWorks from '@/components/landing/how-it-works';
import TrustLevels from '@/components/landing/trust-levels';
import TrustScore from '@/components/landing/trust-score';
import BadgeShowcase from '@/components/landing/badge-showcase';
import FoundingMembers from '@/components/landing/founding-members';
import AuthorityStandards from '@/components/landing/authority-standards';
import Pricing from '@/components/landing/pricing';
import Movement from '@/components/landing/movement';
import Faq from '@/components/landing/faq';
import FinalCta from '@/components/landing/final-cta';
import Footer from '@/components/landing/footer';
import AiAdvisor from '@/components/landing/ai-advisor';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground">
        Skip to main content
      </a>
      <Navigation />
      <main id="main-content" className="flex-grow">
        <Hero />
        <TrustGap />
        <HowItWorks />
        <TrustLevels />
        <TrustScore />
        <BadgeShowcase />
        <AiAdvisor />
        <FoundingMembers />
        <AuthorityStandards />
        <Pricing />
        <Movement />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
