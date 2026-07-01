import React, { useState, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, BedDouble, Bath, Square, Calendar, User, Phone, Mail, MessageSquare, Check, ShieldCheck, Tag } from 'lucide-react';
import { PROPERTIES } from '../data';
import { Property } from '../types';

export default function PropertySlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % PROPERTIES.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + PROPERTIES.length) % PROPERTIES.length);
  };

  const handleBookVisit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) return;
    
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingName('');
      setBookingPhone('');
    }, 4000);
  };

  return (
    <section id="properties" className="relative py-24 bg-brand-blue-dark border-t border-brand-gold/10 overflow-hidden">
      {/* Decorative Blur and Grid */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
                Elite Catalogue
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Curated Estates in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-gold-light text-glow">
                Garhmukteshwar
              </span>
            </h2>
          </div>
          
          {/* Slider controls */}
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-brand-gold/20 hover:border-brand-gold bg-brand-blue-light/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300"
              aria-label="Previous Property"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-sm text-gray-400">
              <span className="text-brand-gold font-bold">{(activeIndex + 1).toString().padStart(2, '0')}</span> / {PROPERTIES.length.toString().padStart(2, '0')}
            </span>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-brand-gold/20 hover:border-brand-gold bg-brand-blue-light/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300"
              aria-label="Next Property"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Viewport (Framer Motion Staggered slider layout) */}
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Show 3 properties starting from the active index (with wrapping around) */}
            {[0, 1, 2].map((offset) => {
              const index = (activeIndex + offset) % PROPERTIES.length;
              const property = PROPERTIES[index];

              return (
                <motion.div
                  key={`${property.id}-${offset}`}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: offset * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative glass-card rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 border border-brand-gold/15 hover:border-brand-gold/40 hover:shadow-brand-gold/10"
                >
                  {/* Property Tag */}
                  {property.tag && (
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1 px-3 py-1 bg-brand-blue-dark/85 backdrop-blur-md rounded-full border border-brand-gold/20">
                      <Tag className="w-3 h-3 text-brand-gold" />
                      <span className="font-sans text-[9px] font-bold text-brand-gold uppercase tracking-wider">
                        {property.tag}
                      </span>
                    </div>
                  )}

                  {/* Buy / Rent tag */}
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-brand-gold text-brand-blue-dark font-sans text-[10px] font-bold uppercase tracking-wider rounded-md shadow-md">
                    For {property.type}
                  </div>

                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark via-brand-blue-dark/40 to-transparent" />
                  </div>

                  {/* Property Info Content */}
                  <div className="p-6 relative">
                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-brand-gold/85 text-xs mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="font-sans font-medium">{property.location}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-brand-gold transition-colors duration-300">
                      {property.title}
                    </h3>

                    {/* Price Tag */}
                    <div className="text-xl sm:text-2xl font-bold text-white mb-4 font-sans tracking-tight">
                      <span className="text-brand-gold font-serif">{property.price}</span>
                    </div>

                    {/* Property Amenities details */}
                    <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/5 text-gray-400 text-xs mb-4">
                      {property.beds > 0 && (
                        <div className="flex items-center gap-1.5">
                          <BedDouble className="w-4 h-4 text-brand-gold/70" />
                          <span>{property.beds} Beds</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-brand-gold/70" />
                        <span>{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Square className="w-4 h-4 text-brand-gold/70" />
                        <span>{property.area}</span>
                      </div>
                    </div>

                    {/* Quick Contact Info Bar */}
                    <div className="flex items-center justify-between gap-1.5 pb-4 text-[10px] text-gray-400 border-b border-white/5 mb-4">
                      <a href="tel:8218519681" className="flex items-center gap-1 hover:text-brand-gold transition-colors font-sans font-medium">
                        <Phone className="w-3 h-3 text-brand-gold/80" />
                        <span>+91 82185 19681</span>
                      </a>
                      <a href="mailto:raoproperties0438@gmail.com" className="flex items-center gap-1 hover:text-brand-gold transition-colors font-sans font-medium truncate max-w-[120px]" title="raoproperties0438@gmail.com">
                        <Mail className="w-3 h-3 text-brand-gold/80" />
                        <span className="truncate">Email Us</span>
                      </a>
                    </div>

                    {/* CTA Details & WhatsApp buttons side by side */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProperty(property)}
                        className="flex-1 py-3 rounded-xl border border-brand-gold/30 group-hover:border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      >
                        View Details
                      </button>
                      <a
                        href={`https://wa.me/918218519681?text=Hi%20Rao%20Properties!%20I%20am%20interested%20in%20your%20property%20%22${encodeURIComponent(property.title)}%22%20located%20in%20${encodeURIComponent(property.location)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/40 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-brand-blue-dark/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl glass-card rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/30 my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setBookingSuccess(false);
                }}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-brand-blue-dark/80 border border-brand-gold/20 flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <span className="text-xl font-bold">✕</span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image side */}
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-brand-blue-dark via-brand-blue-dark/20 to-transparent" />
                  
                  {/* Badge */}
                  {selectedProperty.tag && (
                    <div className="absolute bottom-6 left-6 z-10 px-4 py-1.5 bg-brand-blue-dark/90 rounded-full border border-brand-gold/30">
                      <p className="font-sans text-xs font-semibold text-brand-gold uppercase tracking-wider">
                        {selectedProperty.tag}
                      </p>
                    </div>
                  )}
                </div>

                {/* Info side */}
                <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                  <div>
                    {/* Header Details */}
                    <div className="flex items-center gap-1.5 text-brand-gold text-sm mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-sans font-medium">{selectedProperty.location}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                      {selectedProperty.title}
                    </h3>

                    <p className="text-xl sm:text-2xl font-bold text-brand-gold font-sans mb-6">
                      {selectedProperty.price}
                    </p>

                    {/* Detailed Specifications */}
                    <div className="bg-brand-blue-light/20 rounded-xl p-4 border border-brand-gold/10 mb-6">
                      <h4 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-3">
                        Estate Specifications
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-gray-300">
                        {selectedProperty.beds > 0 && (
                          <div className="flex items-center gap-2">
                            <BedDouble className="w-4.5 h-4.5 text-brand-gold" />
                            <span>{selectedProperty.beds} Bedrooms</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Bath className="w-4.5 h-4.5 text-brand-gold" />
                          <span>{selectedProperty.baths} Bathrooms</span>
                        </div>
                        <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                          <Square className="w-4.5 h-4.5 text-brand-gold" />
                          <span>{selectedProperty.area} Total Area</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed mb-6 font-light">
                      This ultra-premium property in Garhmukteshwar offers high capital gains potential, holy river accessibility, and world-class luxury finishing. Developed under direct guidance of Rao Properties with clear titles and VIP connectivity options.
                    </p>
                  </div>

                  {/* Private Visit Booking Form inside modal */}
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-brand-gold" />
                      Schedule Private Visit
                    </h4>

                    {bookingSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-brand-gold/15 border border-brand-gold rounded-xl flex items-center gap-2"
                      >
                        <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
                        <span className="text-xs text-brand-gold font-semibold">
                          Visit booked! Rao Mohd Kaif's office will reach out shortly.
                        </span>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleBookVisit} className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                            <input
                              type="text"
                              required
                              placeholder="Your Name"
                              value={bookingName}
                              onChange={(e) => setBookingName(e.target.value)}
                              className="w-full bg-brand-blue-dark border border-brand-gold/20 focus:border-brand-gold text-white text-xs rounded-lg pl-9 pr-3 py-2.5 outline-none transition-colors"
                            />
                          </div>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                            <input
                              type="tel"
                              required
                              placeholder="Phone Number"
                              value={bookingPhone}
                              onChange={(e) => setBookingPhone(e.target.value)}
                              className="w-full bg-brand-blue-dark border border-brand-gold/20 focus:border-brand-gold text-white text-xs rounded-lg pl-9 pr-3 py-2.5 outline-none transition-colors"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            type="submit"
                            className="flex-1 py-2.5 bg-brand-gold text-brand-blue-dark font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-brand-gold-light transition-all duration-300 cursor-pointer"
                          >
                            Confirm Appointment
                          </button>
                          <a
                            href={`https://wa.me/918218519681?text=Hi%20Rao%20Properties!%20I%20am%20interested%20in%20scheduling%20a%20private%20visit%20for%20the%20property%20%22${encodeURIComponent(selectedProperty.title)}%22%20priced%20at%20${encodeURIComponent(selectedProperty.price)}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer text-center rounded-lg"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            WhatsApp Us
                          </a>
                        </div>
                      </form>
                    )}
                  </div>

                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
