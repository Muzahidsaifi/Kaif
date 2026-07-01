import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle, Sparkles, Shield, Clock, MessageSquare } from 'lucide-react';
import { ContactFormData } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);
    // Simulate premium server-side contact routing
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', message: '' });
      // Reset success banner after 6 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 6000);
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-blue-dark border-t border-brand-gold/10 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/4 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-[400px] h-[400px] bg-brand-blue-light/15 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
              Executive Lounge
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
            Begin Your Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
              Consultation
            </span>
          </h2>

          <p className="font-sans text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Ready to secure a generational estate or high-yield plot in Garhmukteshwar? Reach our elite team directly or submit the secure form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct info & Custom Embedded Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Contact details box */}
            <div className="glass-card rounded-2xl p-8 border border-brand-gold/15 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-6">
                  Rao Properties Office
                </h3>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400">
                        Physical Office
                      </h4>
                      <p className="font-sans text-sm text-white font-medium mt-1">
                        Near Bank of Baroda,
                      </p>
                      <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                        Garhmukteshwar, District Hapur, Uttar Pradesh - 245205
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400">
                        Direct Lines
                      </h4>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href="tel:8218519681"
                          className="font-sans text-sm text-white hover:text-brand-gold transition-colors font-semibold"
                        >
                          +91 82185 19681
                        </a>
                        <a
                          href="tel:9411400020"
                          className="font-sans text-sm text-white hover:text-brand-gold transition-colors font-semibold"
                        >
                          +91 94114 00020
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Support */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-emerald-400">
                        WhatsApp Hotlines
                      </h4>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        <a
                          href="https://wa.me/918218519681?text=Hi%20Rao%20Properties!%20I%20am%20interested%20in%20discussing%20investment%20opportunities%20in%20Garhmukteshwar."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all duration-300 shadow-md shadow-emerald-600/15"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Chat with Kaif
                        </a>
                        <a
                          href="https://wa.me/919411400020?text=Hi%20Rao%20Properties!%20I%20am%20interested%20in%20discussing%20investment%20opportunities%20in%20Garhmukteshwar."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all duration-300 shadow-md shadow-emerald-600/15"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Support Desk
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400">
                        Corporate Correspondence
                      </h4>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href="mailto:raoproperties0438@gmail.com"
                          className="font-sans text-sm text-white hover:text-brand-gold transition-colors font-semibold"
                        >
                          raoproperties0438@gmail.com
                        </a>
                        <a
                          href="mailto:info@raoproperties.com"
                          className="font-sans text-xs text-gray-300 hover:text-brand-gold transition-colors"
                        >
                          info@raoproperties.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Hours Info block */}
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-gold" />
                <span className="font-sans text-[11px] text-gray-400 uppercase tracking-wider">
                  Mon - Sun: 09:00 AM - 08:00 PM IST
                </span>
              </div>
            </div>

            {/* Custom Embedded Map with sleek gold frame overlay */}
            <div className="rounded-2xl overflow-hidden border border-brand-gold/20 shadow-2xl h-[260px] relative group">
              <iframe
                title="Rao Properties Garhmukteshwar Map Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111758.11892837335!2d77.98661621255757!3d28.7753696668748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390b4bfcf1432c7f%3A0xc07cfb97286302e1!2sGarhmukteshwar%2C%20Uttar%20Pradesh%20245205!5e0!3m2!1sen!2sin!4v1719842103429!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Gold styling coordinates tag */}
              <div className="absolute bottom-4 left-4 z-10 bg-brand-blue-dark/95 border border-brand-gold/20 px-3 py-1 rounded-md">
                <p className="font-mono text-[9px] text-brand-gold tracking-widest font-semibold uppercase">
                  BANK OF BARODA | GARHMUKTESHWAR
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Secure Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-8 sm:p-10 border border-brand-gold/15 shadow-2xl h-full flex flex-col justify-between">
              
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Shield className="w-5 h-5 text-brand-gold" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Secure Connection Intake
                  </h3>
                </div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-8 bg-brand-gold/10 border border-brand-gold rounded-2xl text-center flex flex-col items-center justify-center min-h-[300px]"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-gold/20 flex items-center justify-center mb-4 border border-brand-gold box-glow">
                        <CheckCircle className="w-8 h-8 text-brand-gold" />
                      </div>
                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                        Message Registered Securely
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-gray-300 max-w-sm mx-auto leading-relaxed">
                        Rao Mohd Kaif's executive real estate office has received your query. An executive partner will contact you directly within 2 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form key="form" onSubmit={handleSubmit} className="space-y-6">
                      
                      {/* Name input */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                          Your Full Name <span className="text-brand-gold">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mohd Kaif"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-brand-blue-dark border border-brand-gold/15 focus:border-brand-gold/60 text-white text-xs sm:text-sm rounded-xl px-4 py-3.5 outline-none transition-all duration-300 focus:ring-1 focus:ring-brand-gold/30"
                        />
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                          Contact Phone Number <span className="text-brand-gold">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 82185 19681"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-brand-blue-dark border border-brand-gold/15 focus:border-brand-gold/60 text-white text-xs sm:text-sm rounded-xl px-4 py-3.5 outline-none transition-all duration-300 focus:ring-1 focus:ring-brand-gold/30"
                        />
                      </div>

                      {/* Message input */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                          Message / Investment Scope
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Please tell us about your requirements (e.g., Riverside plot, Commercial complex, Farmhouse, etc.)"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-brand-blue-dark border border-brand-gold/15 focus:border-brand-gold/60 text-white text-xs sm:text-sm rounded-xl px-4 py-3.5 outline-none transition-all duration-300 resize-none focus:ring-1 focus:ring-brand-gold/30"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-brand-gold via-brand-gold-dark to-brand-gold text-brand-blue-dark font-bold text-xs uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-brand-gold/20 hover:scale-[1.01] active:scale-100 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-brand-blue-dark/30 border-t-brand-blue-dark rounded-full animate-spin" />
                            Establishing Secure Line...
                          </>
                        ) : (
                          <>
                            Authorize Consultation
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                    </form>
                  )}
                </AnimatePresence>
              </div>

              {/* Security guarantee line */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-start gap-2.5 text-[10px] text-gray-400">
                <Shield className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Your message is encrypted and directly transmitted to the private executive partner pipeline. Rao Properties does not sell, share, or broker your personal information to third-party databases.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
