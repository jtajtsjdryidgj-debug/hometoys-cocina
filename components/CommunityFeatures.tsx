
import React from 'react';
import { Brain, Code, Mic, Library, MessageCircle } from 'lucide-react';
import { FEATURES, BRAND } from '../constants';

const icons = {
  Brain: Brain,
  Code: Code,
  Mic: Mic,
  Library: Library
};

const CommunityFeatures: React.FC = () => {
  return (
    <div id="community" className="bg-slate-800 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">Join the Nexus</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need to grow
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            We are a community of learners, developers, and researchers passionate about the quantum future.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = icons[feature.icon as keyof typeof icons] || Brain;
              return (
                <div key={feature.id} className="flex flex-col items-start">
                  <div className="rounded-lg bg-slate-900 p-2 ring-1 ring-slate-700/50">
                    <Icon className="h-6 w-6 text-purple-400" aria-hidden="true" />
                  </div>
                  <dt className="mt-4 font-semibold text-white">{feature.title}</dt>
                  <dd className="mt-2 leading-7 text-slate-400">{feature.description}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="mt-16 flex justify-center">
             <a
              href={BRAND.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-indigo-500 flex items-center gap-3 transition-all hover:scale-105"
            >
              <MessageCircle size={24} />
              Join the Conversation on Discord
            </a>
        </div>
      </div>
    </div>
  );
};

export default CommunityFeatures;
