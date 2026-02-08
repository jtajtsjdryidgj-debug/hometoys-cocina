
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutQuantum from './components/AboutQuantum';
import CommunityFeatures from './components/CommunityFeatures';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { BRAND } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <AboutQuantum />
        <CommunityFeatures />
      </main>
      <Footer />

      {/* Floating Discord Button */}
      <a 
        href={BRAND.discord}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] bg-[#5865F2] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce hover:animate-none"
        aria-label="Join Discord"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>
    </div>
  );
};

export default App;
