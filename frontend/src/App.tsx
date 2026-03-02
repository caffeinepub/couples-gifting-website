import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GiftCombosSection from './components/GiftCombosSection';
import BouquetsSection from './components/BouquetsSection';
import TShirtsSection from './components/TShirtsSection';
import CardsSection from './components/CardsSection';
import NamePlatesSection from './components/NamePlatesSection';
import ContactOrderSection from './components/ContactOrderSection';
import Footer from './components/Footer';
import SeedDataBanner from './components/SeedDataBanner';

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <Hero />
        <GiftCombosSection />
        <BouquetsSection />
        <TShirtsSection />
        <CardsSection />
        <NamePlatesSection />
        <ContactOrderSection />
      </main>
      <Footer />
      <SeedDataBanner />
    </div>
  );
}
