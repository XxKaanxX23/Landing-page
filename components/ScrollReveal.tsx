import React, { useEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  enableStagger?: boolean;
  id?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  className = '', 
  enableStagger = false,
  id
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          } else {
            // "Undo" the reveal if we scroll up past the element (it exits via the bottom).
            // We check boundingClientRect.top > 0 to confirm it's below the viewport, not above it.
            // This ensures content we've scrolled past (above us) stays visible.
            if (entry.boundingClientRect.top > 0) {
              entry.target.classList.remove('active');
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      id={id}
      ref={ref} 
      className={`reveal ${enableStagger ? 'stagger-container' : ''} ${className}`}
    >
      {children}
    </div>
  );
};