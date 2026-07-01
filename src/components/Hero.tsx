import React, { MouseEvent } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, Phone, Compass, Users, Sparkles } from 'lucide-react';
import ThreeBuilding from './ThreeBuilding';

export default function Hero() {
  // Mouse position tracking for gentle parallax effect on background glows and panels
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalize to [-0.5, 0.5]
    mouseX.set((clientX / innerWidth) - 0.5);
    mouseY.set((clientY / innerHeight) - 0.5);
  };

  // Parallax translation mapping
  const bgX = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], [-20, 20]);

  const panelX = useTransform(mouseX, [-0.5, 0.5], [10, -10]);
  const panelY = useTransform(mouseY, [-0.5, 0.5], [10, -10]);

  const handleScrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-brand-blue-dark via-brand-blue-dark to-brand-blue"
    >
      {/* Dynamic Glow Spots - Mouse responsive parallax */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute top-[20%] left-[10%] w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-brand-blue-light/20 blur-[100px] sm:blur-[150px] pointer-events-none z-0"
      />
      <motion.div
        style={{ x: panelY, y: bgX }} // Mixed mapping for natural offset
        className="absolute bottom-[20%] right-[10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-brand-gold/5 blur-[120px] sm:blur-[180px] pointer-events-none z-0"
      />

      {/* Decorative vertical lines / corporate geometric grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-40 z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-center lg:self-start px-3 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span className="font-sans text-[11px] font-semibold text-brand-gold uppercase tracking-[0.2em]">
                Elite Real Estate Garhmukteshwar
              </span>
            </motion.div>

            {/* Main Header */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
            >
              Finding Spaces. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
                Creating Homes.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-gray-300 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light"
            >
              Your property, our absolute priority. Discover secure riverside estates, high-yield commercial plazas, and luxury villas in the thriving divine corridor of Garhmukteshwar.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <a
                href="#properties"
                onClick={(e) => handleScrollToSection(e, '#properties')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-blue-dark font-bold text-xs uppercase tracking-widest rounded-full shadow-lg shadow-brand-gold/20 hover:shadow-brand-gold/40 hover:scale-105 transition-all duration-300"
              >
                Explore Properties
                <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollToSection(e, '#contact')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 hover:border-brand-gold/60 text-white hover:text-brand-gold rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-sm bg-white/5 hover:bg-brand-gold/5 transition-all duration-300"
              >
                Contact Now
                <Phone className="w-3.5 h-3.5" />
              </a>
            </motion.div>

            {/* Key Trust Stats (Floating bottom) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-gold text-glow">
                  100+
                </p>
                <p className="font-sans text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-1">
                  Properties
                </p>
              </div>
              <div className="text-center lg:text-left border-x border-white/10 px-4">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-gold text-glow">
                  50+
                </p>
                <p className="font-sans text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-1">
                  Happy Clients
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-gold text-glow">
                  10+
                </p>
                <p className="font-sans text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-1">
                  Yrs Experience
                </p>
              </div>
            </motion.div>

          </div>

          {/* Right 3D Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ x: panelX, y: panelY }}
              className="relative w-full h-[450px] xs:h-[480px] sm:h-[520px] lg:h-[580px] max-w-[500px] lg:max-w-none mx-auto glass-card rounded-3xl p-1.5 box-glow border border-brand-gold/20 overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            >
              {/* Three.js Canvas Component */}
              <ThreeBuilding />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Elegant scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
        <span className="font-sans text-[9px] text-brand-gold/60 tracking-[0.3em] uppercase">
          SCROLL
        </span>
        <div className="w-5 h-9 rounded-full border border-brand-gold/40 flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 rounded-full bg-brand-gold"
          />
        </div>
      </div>
    </section>
  );
}
