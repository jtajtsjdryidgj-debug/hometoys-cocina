
import React from 'react';
import { BRAND } from '../constants';
import { Twitter, Github, MessageCircle, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-800 rounded-full border border-purple-500 flex items-center justify-center overflow-hidden">
              <img src={BRAND.logo} alt="Logo" className="w-full h-full object-cover p-1" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Quantum<span className="text-purple-400">Nexus</span>
            </span>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="p-3 bg-slate-800 text-slate-400 rounded-full hover:bg-purple-600 hover:text-white transition-all"><Twitter size={20} /></a>
            <a href="#" className="p-3 bg-slate-800 text-slate-400 rounded-full hover:bg-purple-600 hover:text-white transition-all"><Github size={20} /></a>
            <a 
              href={BRAND.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 text-slate-400 rounded-full hover:bg-indigo-500 hover:text-white transition-all"
            >
              <MessageCircle size={20} />
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-slate-500 font-medium text-sm uppercase tracking-wider">
              Building the Future Bit by Qubit
            </p>
            <div className="flex items-center justify-center gap-2 text-slate-600 text-sm">
                <span>© 2025 QuantumNexus. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
