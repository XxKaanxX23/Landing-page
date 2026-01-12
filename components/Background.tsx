import React, { useEffect } from 'react';

export const Background: React.FC = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      const laser1 = document.querySelector('.laser-1') as HTMLElement;
      const laser2 = document.querySelector('.laser-2') as HTMLElement;
      const laser3 = document.querySelector('.laser-3') as HTMLElement;

      if (laser1 && laser2) {
        laser1.style.transform = `translate(${x * 30}px, ${y * 30}px) rotate(15deg)`;
        laser2.style.transform = `translate(${x * -30}px, ${y * -30}px) rotate(-10deg)`;
      }
      if (laser3) {
        laser3.style.transform = `translate(${x * 15}px, ${y * 15}px) rotate(5deg)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>
        {`
          :root {
              --charcoal: #0a0a0a;
              --deep-cobalt: #0047FF;
              --electric-cyan: #00FFFF;
              --noise: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          }

          /* FIXED BACKGROUND ARCHITECTURE */
          .viewport-bg {
              position: fixed;
              top: 0;
              left: 0;
              width: 100vw;
              height: 100vh;
              z-index: -10;
              background: radial-gradient(circle at 50% 50%, #111111 0%, #000000 100%);
              overflow: hidden;
          }

          /* THE NOISE OVERLAY - VOLUMETRIC TEXTURE */
          .viewport-bg::before {
              content: "";
              position: absolute;
              inset: 0;
              background-image: var(--noise);
              opacity: 0.05;
              pointer-events: none;
              z-index: 10;
          }

          /* 3D FLOATING TYPOGRAPHY */
          .floating-background-text {
              position: absolute;
              width: 250%;
              top: 15%;
              left: -20%;
              font-size: 18vw;
              font-family: 'Inter', sans-serif;
              font-weight: 900;
              color: rgba(255, 255, 255, 0.03);
              text-transform: uppercase;
              letter-spacing: -0.05em;
              transform: rotate(-8deg);
              white-space: nowrap;
              user-select: none;
              pointer-events: none;
              animation: textDrift 80s linear infinite;
          }

          @keyframes textDrift {
              0% { transform: rotate(-8deg) translateX(0); }
              100% { transform: rotate(-8deg) translateX(-40%); }
          }

          /* NEON WAVEFORMS / LIGHT TRAILS */
          .waveform-container {
              position: absolute;
              width: 100%;
              height: 100%;
              filter: blur(80px); /* Increased blur slightly for softness */
              opacity: 0.6; /* Reduced from 0.8 */
          }

          .laser {
              position: absolute;
              border-radius: 50%;
              filter: blur(60px);
              mix-blend-mode: screen;
              animation: pulse 8s ease-in-out infinite alternate;
          }

          .laser-1 {
              width: 1000px;
              height: 300px;
              background: linear-gradient(90deg, transparent, var(--deep-cobalt), transparent);
              top: 15%;
              left: -10%;
              transform: rotate(15deg);
              opacity: 0.5; /* Reduced from 0.7 */
          }

          .laser-2 {
              width: 1200px;
              height: 400px;
              background: linear-gradient(90deg, transparent, var(--electric-cyan), transparent);
              bottom: 10%;
              right: -10%;
              transform: rotate(-10deg);
              animation-delay: -4s;
              opacity: 0.55; /* Reduced from 0.8 */
          }
          
          .laser-3 {
              width: 800px;
              height: 200px;
              background: radial-gradient(circle, var(--electric-cyan) 0%, transparent 70%);
              top: 50%;
              left: 30%;
              transform: translate(-50%, -50%) rotate(5deg);
              opacity: 0.25; /* Reduced from 0.4 */
              animation-delay: -2s;
              mix-blend-mode: overlay;
          }

          @keyframes pulse {
              0% { opacity: 0.4; transform: scale(1) rotate(var(--r, 0deg)); }
              100% { opacity: 0.8; transform: scale(1.1) rotate(var(--r, 0deg)); }
          }

          /* THE SOLID 50% OVERLAY */
          .dark-overlay {
              position: absolute;
              inset: 0;
              background: rgba(0, 0, 0, 0.35); /* Darkened from 0.2 to reduce brightness */
              z-index: 5;
          }
        `}
      </style>
      <div className="viewport-bg">
        <div className="dark-overlay"></div>
        <div className="floating-background-text">
            DRUM MASTERY SUITE • DRUM MASTERY SUITE • DRUM MASTERY SUITE
        </div>
        <div className="waveform-container">
            <div className="laser laser-1" style={{"--r": "15deg"} as React.CSSProperties}></div>
            <div className="laser laser-2" style={{"--r": "-10deg"} as React.CSSProperties}></div>
            <div className="laser laser-3" style={{"--r": "5deg"} as React.CSSProperties}></div>
        </div>
      </div>
    </>
  );
};