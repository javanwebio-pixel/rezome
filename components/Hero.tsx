import React from 'react';
import { PlayIcon } from './Icons';
import type { SiteContent } from '../siteData';

interface HeroProps {
  content: SiteContent['hero'];
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ content, onCtaClick }) => {
  return (
    <section className="relative hero-gradient text-[var(--color-text-primary)] pt-32 pb-40 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50"></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
          {content.title}
        </h1>
        <p className="text-lg md:text-xl font-medium text-[var(--color-text-secondary)] max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {content.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={onCtaClick}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-on-primary)] font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-[var(--color-primary)]/40 hover:-translate-y-1"
          >
            {content.cta_primary}
          </button>
          <a
            href="#contact"
            className="bg-transparent border-2 border-[var(--color-secondary)] hover:bg-[var(--color-secondary)] text-[var(--color-secondary)] hover:text-[var(--color-text-on-primary)] font-bold py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
          >
            <PlayIcon className="w-6 h-6" />
            <span>{content.cta_secondary}</span>
          </a>
        </div>

        <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="relative mx-auto w-full max-w-4xl">
                 <div className="absolute -inset-8 bg-black/5 rounded-full blur-3xl opacity-50"></div>
                <div className="relative bg-white/60 backdrop-blur-sm p-2 md:p-4 rounded-2xl shadow-2xl border border-gray-200/50">
                     <img 
                        src={content.imageUrl} 
                        alt="Senik Software Dashboard" 
                        className="rounded-lg w-full object-cover object-top aspect-[16/9]"
                    />
                </div>
            </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[var(--color-background)]" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}></div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[var(--color-background)]/50" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)', transform: 'translateY(-1px)' }}></div>
    </section>
  );
};

export default Hero;