import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

const getIcon = (name: string) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return LucideIcons.HelpCircle;
  return IconComponent;
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 bg-brand-blue-light/10 border-t border-brand-gold/10 overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-gold/2 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-blue-light/15 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
            <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
              The Rao Advantage
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6"
          >
            Why Smart Investors <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
              Choose Rao Properties
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-gray-300 text-sm sm:text-base font-light leading-relaxed"
          >
            Navigating the regional land and villa market requires seasoned local wisdom. Here is why we remain the undisputed leaders of real estate transactions in Garhmukteshwar.
          </motion.p>
        </div>

        {/* Advantage Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = getIcon(item.iconName);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.4)' }}
                className="group relative glass-card rounded-2xl p-6 sm:p-8 border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-300 overflow-hidden"
              >
                {/* 3D hover layout line */}
                <div className="absolute top-0 left-0 w-[3px] h-0 bg-brand-gold group-hover:h-full transition-all duration-500 rounded-full" />
                
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:border-brand-gold transition-colors duration-300">
                  <Icon className="w-5 h-5 text-brand-gold group-hover:text-brand-blue-dark transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-bold text-white mb-3 group-hover:text-brand-gold transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
