import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarketOverview } from './components/MarketOverview';
import { TradingInterface } from './components/TradingInterface';
import { InsightsSection } from './components/InsightsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <MarketOverview />
      <TradingInterface />
      <InsightsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}

export default App;
