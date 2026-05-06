import SmoothScrollProvider from './components/SmoothScrollProvider';
import Header from './sections/Header';
import HeroSection from './sections/HeroSection';
import DestinationsSection from './sections/DestinationsSection';
import VesselSection from './sections/VesselSection';
import TrainingSection from './sections/TrainingSection';
import MissionControlSection from './sections/MissionControlSection';
import Footer from './sections/Footer';

export default function App() {
  return (
    <SmoothScrollProvider>
      <Header />
      <main>
        <HeroSection />
        <DestinationsSection />
        <VesselSection />
        <TrainingSection />
        <MissionControlSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
