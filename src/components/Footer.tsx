import React, { MouseEvent } from 'react';
import { Building2, Instagram, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="relative bg-brand-blue-dark pt-16 pb-8 border-t border-brand-gold/15 overflow-hidden">
      {/* Subtle bottom grid */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_right,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Brand Logo & Info column */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-gold via-brand-gold-dark to-brand-gold-light p-[1.5px] shadow-lg shadow-brand-gold/10">
                <div className="w-full h-full bg-brand-blue-dark rounded-[7px] flex items-center justify-center transition-colors group-hover:bg-brand-blue-light/40">
                  <Building2 className="w-5 h-5 text-brand-gold" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide leading-none group-hover:text-brand-gold transition-colors duration-300">
                  RAO
                </span>
                <span className="font-sans text-[10px] tracking-[0.25em] text-brand-gold font-medium uppercase leading-none mt-1">
                  Properties
                </span>
              </div>
            </a>
            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed max-w-sm mt-2">
              The premier brokerage in Garhmukteshwar. Specializing in riverside villas, ultra-luxury farmhouses, and strategic commercial land assets under the litigation-free leadership of Rao Mohd Kaif.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-gray-300">
              <a href="tel:8218519681" className="hover:text-brand-gold transition-colors font-medium">
                📞 +91 82185 19681
              </a>
              <a href="tel:9411400020" className="hover:text-brand-gold transition-colors font-medium">
                📞 +91 94114 00020
              </a>
              <a href="mailto:raoproperties0438@gmail.com" className="hover:text-brand-gold transition-colors font-medium">
                ✉️ raoproperties0438@gmail.com
              </a>
            </div>
          </div>

          {/* Quick links Column */}
          <div className="md:col-span-4">
            <h4 className="font-serif text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              Quick Directory
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs text-gray-400 hover:text-brand-gold transition-colors py-0.5"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social connections Column */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end">
            <h4 className="font-serif text-xs font-bold uppercase tracking-widest text-brand-gold mb-4 md:text-right w-full">
              Connect With Us
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-blue-light/20 border border-brand-gold/15 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold hover:bg-brand-gold/5 transition-all duration-300"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-blue-light/20 border border-brand-gold/15 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold hover:bg-brand-gold/5 transition-all duration-300"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-blue-light/20 border border-brand-gold/15 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold hover:bg-brand-gold/5 transition-all duration-300"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-blue-light/20 border border-brand-gold/15 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold hover:bg-brand-gold/5 transition-all duration-300"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-gray-500 font-light">
            © 2026 Rao Properties. All Rights Reserved. Designed for elite investors.
          </p>
          
          {/* Scroll to top button */}
          <button
            onClick={handleScrollToTop}
            className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-brand-gold/20 text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all duration-300 text-[10px] uppercase font-bold tracking-widest cursor-pointer bg-brand-blue-dark"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </footer>
  );
}
