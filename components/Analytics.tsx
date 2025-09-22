import React from 'react';
import type { SiteContent } from '../siteData';

interface AnalyticsProps {
  content: SiteContent['analytics'];
}

const Analytics: React.FC<AnalyticsProps> = ({ content }) => {
  return (
    <section id="support" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
             <img src={content.imageUrl} alt="" className="w-full h-full object-cover" />
        </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            
          <div className="lg:pr-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[var(--color-text-primary)]">{content.title}</h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
                {content.paragraph}
            </p>
            <a href="#" className="inline-block bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-on-primary)] font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
                {content.cta}
            </a>
          </div>

          <div className="space-y-6">
            {(content.supportPoints || []).map((point, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-white/50 backdrop-blur-sm border border-gray-200/50 shadow-sm">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                        <img src={point.icon} alt={point.title} className="w-6 h-6 object-contain" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-[var(--color-text-primary)]">{point.title}</h3>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1">{point.description}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;