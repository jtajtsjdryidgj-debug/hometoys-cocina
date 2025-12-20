
import React from 'react';
import { Search, Gift, MessageCircle } from 'lucide-react';
import { COLORS, BRAND, PRODUCT } from '../constants';

const Navbar: React.FC = () => {
  const whatsappMessage = encodeURIComponent(`Hola, estoy interesado en el ${PRODUCT.name}`);
  const whatsappLink = `${BRAND.whatsapp}?text=${whatsappMessage}`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center overflow-hidden rounded-xl border-2 border-blue-100 shadow-sm bg-white">
              <img 
                src={BRAND.logo} 
                alt="HomeToys Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-[#0071BC] leading-none uppercase">
                HOME<span style={{ color: COLORS.pink }}>TOYS</span>
              </span>
            </div>
          </div>

          {/* Banner central opcional de Navidad */}
          <div className="hidden lg:flex items-center gap-2 bg-pink-50 px-4 py-2 rounded-full border border-pink-100">
            <Gift size={16} className="text-[#D1409C]" />
            <span className="text-[11px] font-bold text-[#D1409C] uppercase tracking-wider">Edición Especial Navidad 2024</span>
          </div>

          {/* Actions - Ahora enfocado en WhatsApp */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-[#0071BC] font-bold hover:text-pink-500 transition-colors">
              <Search size={20} />
              <span className="text-sm">Buscar</span>
            </button>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#D1409C] text-white px-5 py-2.5 rounded-2xl shadow-lg shadow-pink-100 hover:bg-[#FF00A8] transition-all relative group"
            >
              <MessageCircle size={20} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm">Pedir Ahora</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
