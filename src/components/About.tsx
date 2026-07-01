import { motion } from 'motion/react';
import { ShieldCheck, Award, Users, CheckCircle2, Phone, MessageSquare } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-brand-blue-dark border-t border-brand-gold/10 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-brand-blue-light/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Media Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-brand-gold/15 group aspect-square sm:aspect-video lg:aspect-[4/5]"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                alt="Rao Properties Head Office"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/95 via-brand-blue-dark/20 to-transparent" />
              
              {/* Overlay Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl border border-brand-gold/20 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center">
                    <Award className="w-4 h-4 text-brand-gold" />
                  </div>
                  <span className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                    Our Leadership Vision
                  </span>
                </div>
                <p className="font-sans text-xs text-gray-300 leading-relaxed font-light">
                  "At Rao Properties, we don't just sell plots and structures; we register peace of mind and cultivate wealth across generations."
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="font-serif text-sm font-bold text-brand-gold text-glow">
                    Rao Mohd Kaif
                  </span>
                  <span className="font-sans text-[9px] text-gray-400 uppercase tracking-widest font-semibold">
                    Executive Director
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4 self-start"
            >
              <Users className="w-3.5 h-3.5 text-brand-gold" />
              <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
                Meet The Brand
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6"
            >
              The Most Elite Brokerage in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
                Garhmukteshwar
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-gray-300 text-sm sm:text-base font-light leading-relaxed mb-6"
            >
              Rao Properties, spearheaded by <strong>Rao Mohd Kaif</strong>, stands as the gold standard of real estate consultation. Operating near the banks of the sacred Ganges river in Garhmukteshwar, we specialize in high-end riverside villas, strategic commercial towers, and verified farmhouse spaces.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-8"
            >
              Over the last decade, we have earned the trust of over 50 prominent families and corporate clients. We handle end-to-end legal registration, property clearance, and direct liaison with financial institutions to guarantee your assets are completely litigation-free.
            </motion.p>

            {/* Premium Highlights Bento */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-8"
            >
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-1">
                    100% Legal Guarantee
                  </h4>
                  <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                    Zero-litigation assurance. All property titles are strictly audited before any listing or transaction.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-1">
                    Direct Founder Access
                  </h4>
                  <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                    Enjoy direct executive consultation with Rao Mohd Kaif for prime investment assets and high-value deals.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Fast direct call link */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 bg-brand-blue-light/10 p-4 rounded-2xl border border-brand-gold/15"
            >
              <span className="font-sans text-xs text-gray-300 font-medium">
                Want direct answers right now?
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="tel:8218519681"
                  className="flex items-center gap-1 text-xs text-brand-gold hover:text-white font-bold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  +91 8218519681
                </a>
                <span className="text-gray-600">|</span>
                <a
                  href="tel:9411400020"
                  className="flex items-center gap-1 text-xs text-brand-gold hover:text-white font-bold uppercase tracking-wider transition-colors"
                >
                  +91 9411400020
                </a>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
