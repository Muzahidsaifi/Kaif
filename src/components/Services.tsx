import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../data';

// Helper to resolve Lucide Icon components dynamically by string name
const getIcon = (name: string) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return LucideIcons.HelpCircle;
  return IconComponent;
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-brand-blue-light/10 border-t border-brand-gold/10 overflow-hidden">
      {/* Decorative Golden Orbs in Background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-brand-gold/3 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-brand-blue-light/20 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
            <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
              Executive Services
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6"
          >
            Architecting Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
              Financial Legacy
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-gray-300 text-sm sm:text-base font-light leading-relaxed"
          >
            At Rao Properties, we merge divine location advantages with sharp corporate execution. Our bespoke end-to-end consulting model is built upon four solid pillars.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = getIcon(service.iconName);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: '0 10px 30px -10px rgba(212, 175, 55, 0.15)'
                }}
                className="group relative glass-card rounded-2xl p-8 border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[300px]"
              >
                {/* Glowing corner decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-gold/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon Section */}
                <div>
                  <div className="w-14 h-14 rounded-xl bg-brand-blue-dark/80 border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:border-brand-gold group-hover:bg-brand-gold/10 transition-all duration-300 shadow-inner">
                    <Icon className="w-7 h-7 text-brand-gold group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Decorative golden line at bottom */}
                <div className="w-12 h-[2px] bg-brand-gold/30 group-hover:w-full group-hover:bg-brand-gold transition-all duration-500 rounded-full mt-6" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
