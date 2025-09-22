import React from 'react';
import type { FeatureData } from '../types';
import { CheckCircleIcon } from './Icons';
import type { SiteContent } from '../siteData';

interface FeaturesProps {
  content: SiteContent['features'];
}

const FeatureCard: React.FC<{ feature: FeatureData }> = ({ feature }) => (
  <div className="bg-[var(--color-card-background)] rounded-xl p-6 shadow-sm transition-all duration-300 flex flex-col h-full border border-[var(--color-border)] hover:shadow-lg hover:border-[var(--color-primary)] hover:-translate-y-2">
    <div className="flex items-center gap-4 mb-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
         <img src={feature.icon} alt={feature.title} className="w-7 h-7 object-contain" />
      </div>
      <h3 className="text-lg font-bold text-[var(--color-text-primary)]">{feature.title}</h3>
    </div>
    <ul className="space-y-3 text-[var(--color-text-secondary)] text-sm flex-grow">
      {(feature.points || []).map((point, index) => (
        <li key={index} className="flex items-start gap-2">
            <CheckCircleIcon className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
            <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Features: React.FC<FeaturesProps> = ({ content }) => {
  return (
    <section id="features" className="py-20 bg-[var(--color-background)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">{content.title}</h2>
          {content.subtitle && <p className="mt-4 max-w-3xl mx-auto text-lg text-[var(--color-text-secondary)]">{content.subtitle}</p>}
          <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(content.items || []).map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;