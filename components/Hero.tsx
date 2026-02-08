
import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COLORS, BRAND } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            Welcome to the Quantum Era
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Join the fastest-growing community of quantum computing enthusiasts, researchers, and developers.
            Explore the mysteries of superposition, entanglement, and quantum algorithms together.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href={BRAND.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 flex items-center gap-2 transition-all hover:scale-105"
            >
              <MessageCircle size={20} />
              Join Discord
            </a>
            <a href="#about" className="text-sm font-semibold leading-6 text-white hover:text-purple-300 flex items-center gap-1">
              Learn more <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
