
import React from 'react';
import { COLORS, BRAND } from '../constants';
import { Instagram, Facebook, MessageCircle, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t-8 border-blue-50 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl border-2 border-pink-100 flex items-center justify-center overflow-hidden">
              <img src={BRAND.logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-3xl font-black text-[#0071BC] tracking-tight uppercase">
              HOME<span style={{ color: COLORS.pink }}>TOYS</span>
            </span>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="p-3 bg-blue-50 text-[#0071BC] rounded-2xl hover:bg-[#0071BC] hover:text-white transition-all"><Instagram size={24} /></a>
            <a href="#" className="p-3 bg-blue-50 text-[#0071BC] rounded-2xl hover:bg-[#0071BC] hover:text-white transition-all"><Facebook size={24} /></a>
            <a 
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-green-50 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all"
            >
              <MessageCircle size={24} />
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-slate-400 font-bold text-sm uppercase tracking-[0.3em]">
              El Mejor Regalo de esta Navidad
            </p>
            <div className="flex items-center justify-center gap-2 text-pink-500 font-black">
                <Heart size={16} fill="currentColor" />
                <span>Hecho con amor por HomeToys © 2025</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
