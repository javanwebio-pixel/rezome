import React from 'react';
import { SenikLogo } from './Icons';
import type { SiteContent } from '../siteData';

interface AboutProps {
  content: SiteContent['about'];
}

const About: React.FC<AboutProps> = ({ content }) => {
  return (
    <section id="mission" className="py-24 bg-[var(--color-background)] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block p-4 bg-white rounded-full shadow-md mb-6">
                 <SenikLogo className="w-12 h-12 text-[var(--color-primary)]" />
            </div>
            <h2 className="text-3xl font-extrabold mb-4 text-[var(--color-text-primary)]">{content.title}</h2>
            <p className="text-xl text-[var(--color-text-secondary)] leading-relaxed">
              {content.paragraph}
            </p>
        </div>
      </div>
    </section>
  );
};

export default About;