import React, { useState, useEffect, MouseEvent } from 'react';
import { Menu, X, PhoneCall, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of fixed navbar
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-navbar py-3 shadow-lg'
            : 'bg-transparent py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-gold via-brand-gold-dark to-brand-gold-light p-[1.5px] shadow-lg shadow-brand-gold/10">
                <div className="w-full h-full bg-brand-blue-dark rounded-[7px] flex items-center justify-center transition-colors group-hover:bg-brand-blue-light/40">
                  <Building2 className="w-5 h-5 text-brand-gold group-hover:scale-110 transition-transform duration-300" />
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="relative text-sm font-medium tracking-wide py-2 transition-all duration-300 uppercase text-[12px]"
                  >
                    <span
                      className={`${
                        isActive ? 'text-brand-gold font-semibold' : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="group relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-medium text-white transition-all duration-300 ease-out border border-brand-gold/40 rounded-full shadow-md bg-brand-blue-dark hover:border-brand-gold text-xs uppercase tracking-widest hover:shadow-brand-gold/20"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-gold/10 to-brand-gold-dark/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                <span className="relative flex items-center gap-2 text-brand-gold group-hover:text-white font-semibold transition-colors duration-300">
                  <PhoneCall className="w-3.5 h-3.5" />
                  Get Consultation
                </span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6 text-brand-gold" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-blue-dark/95 backdrop-blur-lg md:hidden flex flex-col justify-center px-6"
          >
            {/* Mobile Nav Links */}
            <nav className="flex flex-col items-center gap-6">
              {navItems.map((item, i) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: i * 0.05 }}
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`text-xl font-serif tracking-widest uppercase transition-colors py-2 ${
                      isActive ? 'text-brand-gold font-bold text-glow' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </motion.a>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="mt-6 w-full max-w-xs"
              >
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full border border-brand-gold text-brand-gold font-semibold uppercase tracking-wider text-xs bg-brand-gold/10 hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 shadow-md shadow-brand-gold/10"
                >
                  <PhoneCall className="w-4 h-4" />
                  Get Consultation
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
