import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Phone, Check, Shield } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<'kaif' | 'support'>('kaif');
  const [customMessage, setCustomMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = selectedAgent === 'kaif' ? '918218519681' : '919411400020';
    const baseText = customMessage.trim() || 'Hi Rao Properties! I am looking for premium properties in Garhmukteshwar.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(baseText)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Pulse Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-14 h-14 bg-emerald-600 hover:bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)] cursor-pointer border border-emerald-500/30"
        aria-label="Contact on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping [animation-duration:2s]" />
        {isOpen ? <X className="w-6 h-6 relative z-10" /> : <MessageSquare className="w-6 h-6 relative z-10 fill-white" />}
      </motion.button>

      {/* Popover Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-18 right-0 w-80 sm:w-96 glass-card rounded-2xl border border-brand-gold/30 shadow-2xl p-6 overflow-hidden bg-brand-blue-dark/95 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                    WhatsApp Hotline
                  </h4>
                  <p className="text-[10px] text-gray-400 leading-none">Typical reply time: Under 5 mins</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer text-xs"
              >
                ✕
              </button>
            </div>

            {/* Chat Agent selector */}
            <div className="space-y-2.5 mb-4">
              <p className="text-[9px] uppercase tracking-wider text-brand-gold font-bold">Select Active Line</p>
              
              {/* Agent 1: Rao Mohd Kaif */}
              <button
                type="button"
                onClick={() => setSelectedAgent('kaif')}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                  selectedAgent === 'kaif'
                    ? 'bg-brand-gold/10 border-brand-gold text-white'
                    : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold font-bold font-serif text-xs border border-brand-gold/30">
                    RK
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Rao Mohd Kaif</p>
                    <p className="text-[9px] text-brand-gold font-mono uppercase tracking-widest">Executive Partner</p>
                  </div>
                </div>
                {selectedAgent === 'kaif' && <Check className="w-4 h-4 text-brand-gold" />}
              </button>

              {/* Agent 2: Support Desk */}
              <button
                type="button"
                onClick={() => setSelectedAgent('support')}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                  selectedAgent === 'support'
                    ? 'bg-brand-gold/10 border-brand-gold text-white'
                    : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold font-serif text-xs border border-emerald-500/30">
                    SD
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Support Desk</p>
                    <p className="text-[9px] text-emerald-400 font-mono uppercase tracking-widest">Immediate Response</p>
                  </div>
                </div>
                {selectedAgent === 'support' && <Check className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>

            {/* Custom pre-filled message */}
            <form onSubmit={handleSendMessage} className="space-y-3">
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-1">
                  Your Message (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="e.g. I want to buy a riverside villa."
                  className="w-full bg-brand-blue-dark border border-brand-gold/15 focus:border-brand-gold text-white text-xs rounded-xl p-2.5 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/20"
              >
                <span>Start Chat Session</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 justify-center text-[8px] text-gray-500 uppercase tracking-wider">
              <Shield className="w-3 h-3 text-brand-gold" />
              Direct, encrypted connection
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
