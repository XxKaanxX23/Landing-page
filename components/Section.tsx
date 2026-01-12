import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  enableStagger?: boolean;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className = '', 
  id,
  enableStagger = false 
}) => {
  // Allow overriding the default max-w-4xl if a max-w class is provided
  const widthClass = className.includes('max-w-') ? '' : 'max-w-4xl';

  return (
    <section id={id} className={`${widthClass} mx-auto px-6 py-16 md:py-24 ${className}`}>
      <ScrollReveal enableStagger={enableStagger}>
        {children}
      </ScrollReveal>
    </section>
  );
};