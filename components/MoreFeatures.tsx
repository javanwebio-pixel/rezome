import React from 'react';
import type { FeatureData } from '../types';
import type { SiteContent } from '../siteData';

interface MoreFeaturesProps {
  content: SiteContent['moreFeatures'];
}

const ProductCard: React.FC<{ feature: FeatureData }> = ({ feature }) => (
    <div className="bg-[var(--color-card-background)] rounded-xl p-6 shadow-sm transition-all duration-300 flex flex-col h-full border border-[var(--color-border)] hover:shadow-md hover:-translate-y-1">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
          <img src={feature.icon} alt={feature.title} className="w-8 h-8 object-contain" />
        </div>
        <h3 className="text-lg font-bold text-[var(--color-text-primary)]">{feature.title}</h3>
      </div>
      <p className="text-[var(--color-text-secondary)] text-sm flex-grow">
        {feature.description}
      </p>
  </div>
);


const MoreFeatures: React.FC<MoreFeaturesProps> = ({ content }) => {
  return (
    <section id="products" className="py-20" style={{ backgroundColor: '#F9FAFB' /* A slightly different shade */ }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">{content.title}</h2>
          <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(content.items || []).map((feature, index) => (
            <ProductCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreFeatures;