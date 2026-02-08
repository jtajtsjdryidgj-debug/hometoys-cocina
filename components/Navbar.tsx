
import React from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BRAND } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center overflow-hidden rounded-full border border-purple-500 shadow-sm bg-slate-800">
              <img 
                src={BRAND.logo} 
                alt="QuantumNexus Logo"
                className="w-full h-full object-cover p-1"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Quantum<span className="text-purple-400">Nexus</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Home</a>
            <a href="#about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">About</a>
            <a href="#community" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Community</a>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href={BRAND.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-lg shadow-lg hover:bg-purple-500 transition-all"
            >
              <MessageCircle size={18} />
              <span className="font-semibold text-sm">Join Discord</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-800">Home</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">About</a>
            <a href="#community" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Community</a>
            <a
              href={BRAND.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 bg-purple-600 text-white px-5 py-3 rounded-lg font-semibold"
            >
              Join Discord
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
