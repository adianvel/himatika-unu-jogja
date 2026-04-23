import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ContactSection from './components/sections/ContactSection';
import HeroSection from './components/sections/HeroSection';
import MitraSection from './components/sections/MitraSection';
import ProkerSection from './components/sections/ProkerSection';
import SambutanSection from './components/sections/SambutanSection';
import TentangSection from './components/sections/TentangSection';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroImgSrc, setHeroImgSrc] = useState('/images/hero-tech-bg.jpg');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-[#E9ECEF] selection:bg-blue-500 selection:text-white flex flex-col w-full h-full min-h-screen">
      <Navbar isScrolled={isScrolled} />

      <main className="flex-grow flex flex-col">
        <HeroSection heroImgSrc={heroImgSrc} onHeroImgError={() => setHeroImgSrc('/images/hima-herosection.webp')} />
        <SambutanSection />
        <TentangSection />
        <ProkerSection />
        <MitraSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

