/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Scissors, 
  Calendar, 
  Instagram, 
  Facebook, 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronRight,
  Sparkles,
  Camera,
  User,
  MessageCircle,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Service = {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
};

// --- Constants ---
const SERVICES: Service[] = [
  { id: '1', name: 'Precision Cut', price: '$85+', duration: '60 min', description: 'Expertly crafted cuts tailored to your face shape and hair texture.' },
  { id: '2', name: 'Signature Balayage', price: '$250+', duration: '180 min', description: 'Hand-painted highlights for a natural, sun-kissed look.' },
  { id: '3', name: 'Luxe Color & Gloss', price: '$120+', duration: '90 min', description: 'Vibrant, long-lasting color with an ultra-shine finish.' },
  { id: '4', name: 'Keratin Treatment', price: '$300+', duration: '150 min', description: 'Smooth, frizz-free hair that lasts for months.' },
  { id: '5', name: 'Bridal Styling', price: '$150+', duration: '90 min', description: 'Elegant and timeless styles for your most special day.' },
  { id: '6', name: 'Deep Conditioning', price: '$45+', duration: '30 min', description: 'Intensive hydration and repair for damaged or dry hair.' },
];

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800',
];

// --- Components ---

const Navbar = ({ activeSection, setActiveSection }: { activeSection: string, setActiveSection: (s: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
    { id: 'book', label: 'Book' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-zinc-950/90 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveSection('home')}
        >
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Scissors className="text-zinc-950 w-5 h-5" />
          </div>
          <span className="text-xl font-serif font-bold tracking-widest uppercase">Noir & Gold</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-sm font-medium tracking-widest uppercase transition-colors hover:text-gold ${activeSection === item.id ? 'text-gold' : 'text-zinc-400'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2.5 bg-gold text-zinc-950 text-xs font-bold tracking-widest uppercase rounded-full hover:bg-gold-light transition-colors"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-zinc-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-zinc-900 border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsMobileMenuOpen(false);
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-left text-lg font-serif ${activeSection === item.id ? 'text-gold' : 'text-zinc-400'}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=2000" 
          alt="Salon Interior" 
          className="w-full h-full object-cover opacity-40 scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950" />
        <div className="absolute inset-0 bg-zinc-950/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold/30 text-gold text-xs font-bold tracking-[0.3em] uppercase mb-8">
            Est. 2024 • Luxury Hair Studio
          </span>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
            Elevate Your <span className="italic text-gold-gradient">Signature</span> Style
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Experience the pinnacle of hair artistry at Noir & Gold. Where precision meets passion in a space designed for the modern individual.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-10 py-5 bg-gold text-zinc-950 font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Appointment <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 border border-white/20 text-white font-bold tracking-widest uppercase rounded-full hover:bg-white/5 transition-all"
            >
              View Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Expertise</h2>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight">Curated Services for <span className="italic text-zinc-500">Exceptional</span> Results</h3>
          </div>
          <p className="text-zinc-400 max-w-md font-light">
            Every service begins with a comprehensive consultation to ensure your vision is brought to life with technical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-3xl group hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-zinc-950 transition-colors">
                  <Scissors className="w-6 h-6" />
                </div>
                <span className="text-gold font-serif text-2xl">{service.price}</span>
              </div>
              <h4 className="text-2xl font-serif mb-3 group-hover:text-gold transition-colors">{service.name}</h4>
              <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">{service.description}</p>
              <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold tracking-widest uppercase">
                <Clock className="w-4 h-4" />
                {service.duration}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-32 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">The Lookbook</h2>
          <h3 className="text-5xl md:text-6xl font-serif">Recent <span className="italic">Transformations</span></h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden group"
            >
              <img 
                src={img} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Camera className="text-white w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5]"
            >
              <img 
                src="https://images.unsplash.com/photo-1593702295094-ada74bc4a149?auto=format&fit=crop&q=80&w=1000" 
                alt="Stylist at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-gold/20 rounded-3xl translate-x-6 translate-y-6 -z-0" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Story</h2>
            <h3 className="text-5xl font-serif mb-8 leading-tight">Crafting Beauty with <span className="italic">Intention</span></h3>
            <div className="space-y-6 text-zinc-400 font-light leading-relaxed text-lg">
              <p>
                Founded in 2024, Noir & Gold was born from a desire to create a sanctuary where style and sophistication meet. We believe that hair is the ultimate expression of identity.
              </p>
              <p>
                Our team of master stylists is dedicated to staying at the forefront of global trends while maintaining a commitment to the health and integrity of your hair. We use only the finest sustainable products to ensure a premium experience from start to finish.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-4xl font-serif text-gold mb-2">12+</div>
                <div className="text-xs font-bold tracking-widest uppercase text-zinc-500">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-serif text-gold mb-2">5k+</div>
                <div className="text-xs font-bold tracking-widest uppercase text-zinc-500">Happy Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xqeyabqe', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert('Something went wrong. Please try again or contact us via WhatsApp.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Network error. Please try again.');
    }
  };

  return (
    <section id="book" className="py-32 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Reservations</h2>
            <h3 className="text-5xl font-serif mb-8">Ready for a <span className="italic">New You?</span></h3>
            <p className="text-zinc-400 font-light mb-12 text-lg">
              Choose your preferred booking method. Fill out our detailed form for a scheduled appointment, or reach out instantly via WhatsApp for quick inquiries.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-white/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Our Location</h4>
                  <p className="text-zinc-500 font-light">123 Luxury Ave, Fashion District<br />New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-white/10">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Working Hours</h4>
                  <p className="text-zinc-500 font-light">Mon - Sat: 9:00 AM - 8:00 PM<br />Sun: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <a 
                href="https://wa.me/0766271656" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-bold tracking-widest uppercase rounded-full hover:bg-[#128C7E] transition-all hover:scale-105"
              >
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="glass-panel p-10 rounded-[2.5rem]">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center text-gold mb-8">
                  <Check className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-serif mb-4">Request Received</h4>
                <p className="text-zinc-400 font-light">We'll contact you shortly to confirm your appointment time. Thank you for choosing Noir & Gold.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-10 text-gold text-xs font-bold tracking-widest uppercase hover:underline"
                >
                  Book Another Session
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Select Service</label>
                    <select 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors appearance-none"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="" className="bg-zinc-900">Choose a service</option>
                      {SERVICES.map(s => (
                        <option key={s.id} value={s.name} className="bg-zinc-900">{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Preferred Date</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 ml-1">Preferred Time</label>
                    <input 
                      required
                      type="time" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-gold text-zinc-950 font-bold tracking-widest uppercase rounded-2xl hover:bg-gold-light transition-all mt-4"
                >
                  Confirm Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                <Scissors className="text-zinc-950 w-4 h-4" />
              </div>
              <span className="text-lg font-serif font-bold tracking-widest uppercase">Noir & Gold</span>
            </div>
            <p className="text-zinc-500 font-light text-sm leading-relaxed">
              Redefining the salon experience with premium artistry and a commitment to your unique style.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-white/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-white/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-widest uppercase text-zinc-300 mb-8">Quick Links</h5>
            <ul className="space-y-4 text-zinc-500 text-sm font-light">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#book" className="hover:text-gold transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-widest uppercase text-zinc-300 mb-8">Contact</h5>
            <ul className="space-y-4 text-zinc-500 text-sm font-light">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold" />
                +1 (212) 555-0123
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-gold" />
                hello@noirandgold.com
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1" />
                123 Luxury Ave, Fashion District<br />New York, NY 10001
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-widest uppercase text-zinc-300 mb-8">Newsletter</h5>
            <p className="text-zinc-500 text-sm font-light mb-6">Subscribe for style tips and exclusive offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-gold/50 w-full"
              />
              <button className="px-4 py-2 bg-gold text-zinc-950 rounded-xl text-xs font-bold uppercase hover:bg-gold-light transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-[10px] font-bold tracking-widest uppercase">
          <p>© 2024 Noir & Gold Studio. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'services', 'gallery', 'about', 'book'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
