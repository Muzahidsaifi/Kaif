import React, { useState, useRef, MouseEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, BedDouble, Bath, Square, Star, Calendar, MessageSquare, Phone, Mail, CheckCircle, Sparkles } from 'lucide-react';
import { PROPERTIES } from '../data';
import { Property } from '../types';
import Property3DViewer from './Property3DViewer';

// A specialized local 3D Tilt Card wrapper component for the featured section
function FeaturedTiltCard({ property, onBook }: { property: Property; onBook: (prop: Property) => void }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [view3D, setView3D] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    // Disable heavy tilt math if interacting with the active 3D model viewer to prevent jarring cursor shifts
    if (view3D) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Calculate rotation angles (max tilt 10 degrees)
    const rotateX = -(mouseY / (height / 2)) * 10;
    const rotateY = (mouseX / (width / 2)) * 10;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered && !view3D ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
      }}
      className="group relative glass-card rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/15 hover:border-brand-gold/50 transition-all duration-300 h-full flex flex-col justify-between hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]"
    >
      {/* 3D Depth Card Overlay Glow */}
      <div
        style={{
          transform: 'translateZ(20px)',
          pointerEvents: 'none',
        }}
        className="absolute inset-0 bg-gradient-to-tr from-brand-gold/0 via-brand-gold/2 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
      />

      <div>
        {/* Card Header Media */}
        <div className="relative h-60 overflow-hidden" style={{ transform: 'translateZ(10px)' }}>
          <AnimatePresence mode="wait">
            {view3D ? (
              <motion.div
                key="3d"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full p-1 bg-slate-950/80"
              >
                <Property3DViewer propertyId={property.id} title={property.title} />
              </motion.div>
            ) : (
              <motion.img
                key="photo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={property.image}
                alt={property.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            )}
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark via-brand-blue-dark/10 to-transparent pointer-events-none" />

          {/* Premium Tag */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 bg-brand-blue-dark/95 rounded-md border border-brand-gold/30">
            <Star className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
            <span className="font-sans text-[9px] font-bold text-brand-gold uppercase tracking-wider">
              VIP Featured
            </span>
          </div>

          {/* Toggle 3D Blueprint button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setView3D(!view3D);
            }}
            className="absolute bottom-4 right-4 z-20 flex items-center gap-1 px-2.5 py-1.5 bg-brand-blue-dark border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 rounded-md font-sans text-[9px] font-bold uppercase tracking-wider cursor-pointer shadow-md shadow-brand-gold/10"
          >
            <Sparkles className="w-2.5 h-2.5 animate-pulse" />
            <span>{view3D ? "Show Photo" : "3D Blueprint"}</span>
          </button>

          {/* Acquisition Status Type Tag */}
          <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-brand-blue-dark border border-brand-gold/40 text-brand-gold font-sans text-[9px] font-bold uppercase tracking-wider rounded-md">
            For {property.type}
          </div>
        </div>

        {/* Content Details */}
        <div className="p-6" style={{ transform: 'translateZ(30px)' }}>
          {/* Location pin */}
          <div className="flex items-center gap-1.5 text-brand-gold text-xs mb-3">
            <MapPin className="w-4 h-4" />
            <span className="font-sans font-medium">{property.location}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2 leading-tight group-hover:text-brand-gold transition-colors duration-300">
            {property.title}
          </h3>

          {/* Price */}
          <p className="text-xl sm:text-2xl font-sans font-extrabold text-white mb-4">
            <span className="text-brand-gold">{property.price}</span>
          </p>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-3 py-3 border-y border-white/5 text-gray-400 text-xs mb-4">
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
          <div className="flex items-center justify-between gap-1.5 pt-1.5 text-[10px] text-gray-400 border-t border-white/5">
            <a href="tel:8218519681" className="flex items-center gap-1 hover:text-brand-gold transition-colors font-sans font-medium">
              <Phone className="w-3 h-3 text-brand-gold/80" />
              <span>+91 82185 19681</span>
            </a>
            <a href="mailto:raoproperties0438@gmail.com" className="flex items-center gap-1 hover:text-brand-gold transition-colors font-sans font-medium truncate max-w-[120px]" title="raoproperties0438@gmail.com">
              <Mail className="w-3 h-3 text-brand-gold/80" />
              <span className="truncate">Email Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Button footer */}
      <div className="p-6 pt-0 flex gap-2" style={{ transform: 'translateZ(15px)' }}>
        <button
          onClick={() => onBook(property)}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-blue-dark hover:from-brand-gold-light hover:to-brand-gold font-bold text-[10px] uppercase tracking-wider transition-all duration-300 shadow-md shadow-brand-gold/10 hover:shadow-brand-gold/30 flex items-center justify-center gap-1.5 cursor-pointer text-center"
        >
          Book VIP
        </button>
        <a
          href={`https://wa.me/918218519681?text=Hi%20Rao%20Properties!%20I%20am%20interested%20in%20your%20featured%20property%20%22${encodeURIComponent(property.title)}%22%20located%20in%20${encodeURIComponent(property.location)}.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all duration-300 shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/40 flex items-center justify-center gap-1.5 cursor-pointer text-center"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function FeaturedProperties() {
  const [selectedProp, setSelectedProp] = useState<Property | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [success, setSuccess] = useState(false);

  // Filter properties to only featured ones
  const featured = PROPERTIES.filter((p) => p.isFeatured);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setName('');
      setPhone('');
      setSelectedProp(null);
    }, 4000);
  };

  return (
    <section id="featured" className="relative py-24 bg-brand-blue-dark border-t border-brand-gold/10 overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-[15%] left-[5%] w-[400px] h-[400px] bg-brand-blue-light/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] right-[5%] w-[350px] h-[350px] bg-brand-gold/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section with entrance animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4">
            <Star className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
            <span className="font-sans text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">
              The Gold Standard
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
            Elite Architectural <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold text-glow">
              Showcase
            </span>
          </h2>

          <p className="font-sans text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Move your cursor over these premium cards to experience our signature 3D depth effect. Tap <span className="text-brand-gold font-semibold">3D Blueprint</span> to load optimized, interactive 3D structures directly inside the card.
          </p>
        </motion.div>

        {/* 3D Cards Grid with Scroll-Triggered stagger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((property, idx) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
            >
              <FeaturedTiltCard
                property={property}
                onBook={(prop) => setSelectedProp(prop)}
              />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Featured Booking Dialog */}
      <AnimatePresence>
        {selectedProp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue-dark/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-md glass-card rounded-2xl p-8 border border-brand-gold/30 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setSelectedProp(null);
                  setSuccess(false);
                }}
                className="absolute top-4 right-4 w-8 h-8 rounded-full border border-brand-gold/20 flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="text-center mb-6">
                <Star className="w-10 h-10 text-brand-gold mx-auto mb-3 text-glow" />
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-1">
                  VIP Reservation
                </h3>
                <p className="font-sans text-xs text-brand-gold uppercase tracking-widest">
                  {selectedProp.title}
                </p>
              </div>

              {success ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-brand-gold/15 border border-brand-gold rounded-xl text-center"
                >
                  <CheckCircle className="w-10 h-10 text-brand-gold mx-auto mb-3" />
                  <p className="font-serif text-lg font-bold text-white mb-1">
                    Booking Confirmed!
                  </p>
                  <p className="font-sans text-xs text-gray-300">
                    Rao Mohd Kaif's executive team has locked your VIP slot. We will contact you at <span className="text-brand-gold font-bold">{phone}</span> within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mohd Kaif"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-brand-blue-dark/80 border border-brand-gold/20 focus:border-brand-gold text-white text-xs rounded-xl px-4 py-3 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">
                      Direct Contact Phone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 82185 19681"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-brand-blue-dark/80 border border-brand-gold/20 focus:border-brand-gold text-white text-xs rounded-xl px-4 py-3 outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-blue-dark font-bold text-xs uppercase tracking-widest rounded-xl hover:from-brand-gold-light hover:to-brand-gold transition-all duration-300 cursor-pointer shadow-md shadow-brand-gold/10"
                  >
                    Authorize VIP Request
                  </button>

                  <p className="text-[9px] text-center text-gray-400 mt-4 leading-normal">
                    *Rao Properties respects your privacy. All calls and registration audits are completely confidential.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
