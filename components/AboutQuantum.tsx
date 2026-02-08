
import React from 'react';
import { Cpu, Atom, Layers } from 'lucide-react';
import { COLORS } from '../constants';

const features = [
  {
    name: 'Superposition',
    description:
      'Unlike classical bits that are either 0 or 1, qubits can exist in a state that is a superposition of both. This allows quantum computers to process a vast amount of possibilities simultaneously.',
    icon: Layers,
  },
  {
    name: 'Entanglement',
    description:
      'A phenomenon where particles become interconnected such that the state of one instantaneously influences the state of another, regardless of the distance separating them.',
    icon: Atom,
  },
  {
    name: 'Quantum Speedup',
    description:
      'Quantum algorithms can solve specific complex problems exponentially faster than the best known classical algorithms, revolutionizing fields like cryptography and drug discovery.',
    icon: Cpu,
  },
];

const AboutQuantum: React.FC = () => {
  return (
    <div id="about" className="bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">Understanding the Basics</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What is Quantum Computing?
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Quantum computing harnesses the laws of quantum mechanics to process information in ways that classical computers cannot. It's not just faster; it's a fundamental shift in computation.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                  <feature.icon className="h-5 w-5 flex-none text-purple-400" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-400">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default AboutQuantum;
