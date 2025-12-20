
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductPage from './components/ProductPage';
import Snowfall from './components/Snowfall';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { BRAND, PRODUCT } from './constants';

const App: React.FC = () => {
  const whatsappMessage = encodeURIComponent(`Hola, estoy interesado en el ${PRODUCT.name}`);
  const whatsappLink = `${BRAND.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Snowfall />
      <Navbar />
      <main className="flex-grow pt-20">
        <ProductPage />
      </main>
      <Footer />

      {/* Botón flotante de WhatsApp */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce hover:animate-none"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>
    </div>
  );
};

export default App;
