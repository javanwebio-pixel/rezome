import React from 'react';
import type { SiteContent } from '../siteData';

interface ClientsProps {
  content: SiteContent['clients'];
}

const Clients: React.FC<ClientsProps> = ({ content }) => {
  // Duplicate logos for a seamless scroll effect
  const extendedLogos = [...(content.logos || []), ...(content.logos || [])];

  return (
    <section className="py-20 bg-[var(--color-card-background)] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">{content.title}</h2>
          <p className="text-[var(--color-text-secondary)] mt-2 max-w-2xl mx-auto">{content.subtitle}</p>
        </div>
        <div 
          className="w-full inline-flex flex-nowrap overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent 0, black 128px, black calc(100% - 128px), transparent 100%)' }}
        >
          <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
            {extendedLogos.map((logo, index) => (
              <li key={index} className="flex-shrink-0">
                <img 
                  src={logo.imageUrl} 
                  alt={logo.name} 
                  className="h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Clients;