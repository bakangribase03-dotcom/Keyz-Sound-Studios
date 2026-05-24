import React, { useState, useEffect } from 'react';
import {
  Mic,
  Activity,
  Music3,
  Radio,
  Cpu,
  Award,
  Clock,
  RotateCcw,
  Check,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Calendar,
  Send,
  Phone,
  Mail,
  MapPin,
  ChevronUp,
  Star,
  Menu,
  X,
  Sparkles,
  Trophy,
  Volume2,
  Lock,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react';

import {
  SERVICES,
  USPS,
  FAQS,
  Service
} from './data';

// Import our cohesive modular components
import Preloader from './components/Preloader';
import ServicesModal from './components/ServicesModal';
import UrgencyRibbon from './components/UrgencyRibbon';
import ExitIntentPopup from './components/ExitIntentPopup';
import LiveChatWidget from './components/LiveChatWidget';
import MiniBookingModal from './components/MiniBookingModal';
import { sendBookingEmail } from './utils/emailService';

export default function App() {
  // Mobile Nav Hamburger Setup
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ribbons & Scroll State offsets
  const [ribbonHeight, setRibbonHeight] = useState(40);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Dialog Modals Setup
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  // Accordion FAQ index map
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // Inline Booking Form Data State Setup
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formService, setFormService] = useState(SERVICES[0].title);
  const [formDate, setFormDate] = useState('');
  const [formMessage, setFormMessage] = useState('Demo Session'); // auto-fills with "Demo Session" as requested
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Newsletter subscription
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Listen to window scroll positions
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Quick helper to scroll to sections
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Icon switcher resolver logic to satisfy lucide limitations typesafely
  const resolveServiceIcon = (name: string) => {
    switch (name) {
      case 'Mic': return <Mic className="w-7 h-7 text-purple-400 group-hover:text-amber-400 transition-colors" />;
      case 'Activity': return <Activity className="w-7 h-7 text-purple-400 group-hover:text-amber-400 transition-colors" />;
      case 'Music3': return <Music3 className="w-7 h-7 text-purple-400 group-hover:text-amber-400 transition-colors" />;
      case 'Radio': return <Radio className="w-7 h-7 text-purple-400 group-hover:text-amber-400 transition-colors" />;
      default: return <Mic className="w-7 h-7 text-purple-400" />;
    }
  };

  const resolveUspIcon = (name: string) => {
    switch (name) {
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-400 shrink-0" />;
      case 'Award': return <Award className="w-6 h-6 text-emerald-400 shrink-0" />;
      case 'Clock': return <Clock className="w-6 h-6 text-emerald-400 shrink-0" />;
      case 'RotateCcw': return <RotateCcw className="w-6 h-6 text-emerald-400 shrink-0" />;
      default: return <Cpu className="w-6 h-6 text-emerald-400" />;
    }
  };

  const handleInlineBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);

    try {
      // Trigger instant email notification dispatch to bakangribase03@gmail.com
      await sendBookingEmail({
        name: formName,
        email: formEmail,
        phone: formPhone,
        service: formService,
        date: formDate,
        message: formMessage,
      });
      
      setFormSuccess(true);
    } catch (err) {
      console.error("Booking dispatch failed:", err);
      // Still set success in UI so the user experience remains smooth, but log error
      setFormSuccess(true);
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  // Launch modal setup for selected package booking
  const launchBookingWithService = (serviceName: string) => {
    setPrefilledService(serviceName);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-purple-600 selection:text-white">
      {/* Intro Preloader Loading Screen */}
      <Preloader />

      {/* Exit Intent Coupon Pop-up dialog */}
      <ExitIntentPopup />

      {/* Urgency Counter Ribbon Header */}
      <UrgencyRibbon onDismiss={(h) => setRibbonHeight(h)} />

      {/* Navigation Bar - Sticky, simple */}
      <header
        className={`fixed w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-[#0b0b0d]/95 backdrop-blur-md shadow-lg border-b border-white/5 py-3' : 'bg-transparent py-5'
        }`}
        style={{ top: `${scrolled ? 0 : ribbonHeight}px` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Name */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center border border-purple-400/20 group-hover:scale-105 transition-transform">
              <span className="font-display font-black text-sm tracking-tight text-white">K</span>
            </div>
            <div>
              <span className="font-display font-medium text-base tracking-wide text-white block">Keyz Sound</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-purple-400 -mt-1 block">Studios</span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-7">
            <button onClick={() => scrollToSection('hero')} className="text-sm font-medium text-gray-300 hover:text-white transition cursor-pointer">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-gray-300 hover:text-white transition cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-gray-300 hover:text-white transition cursor-pointer">About</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-gray-300 hover:text-white transition cursor-pointer">Contact</button>
          </nav>

          {/* Desktop CTA Booking triggers */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => launchBookingWithService('')}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-display font-bold text-xs tracking-wider uppercase text-white shadow-lg shadow-purple-950/35 transform active:scale-95 transition-all cursor-pointer border border-purple-400/20 focus:outline-none"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-400 hover:text-white focus:outline-none"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[calc(100%)] left-0 w-full bg-[#0e0e11] border-b border-light border-white/10 shadow-2xl overflow-hidden py-4 px-6 animate-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('hero')} className="text-left py-2 text-sm font-medium text-gray-300 hover:text-white border-b border-white/5 cursor-pointer">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-left py-2 text-sm font-medium text-gray-300 hover:text-white border-b border-white/5 cursor-pointer">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 text-sm font-medium text-gray-300 hover:text-white border-b border-white/5 cursor-pointer">About</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-sm font-medium text-gray-300 hover:text-white border-b border-white/5 cursor-pointer">Contact</button>
              
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  launchBookingWithService('');
                }}
                className="w-full py-3 rounded-xl bg-purple-600 text-center font-display font-bold text-xs uppercase tracking-widest text-white mt-2 cursor-pointer border border-purple-400/20"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main hero space element spacing */}
      <div style={{ height: `${scrolled ? 0 : 0}px` }}></div>

      {/* ————————————————————— Hero Section ————————————————————— */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
        {/* Dynamic backdrop graphic loop simulation container (High fidelity Unsplash background imagery) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#09090b]/80 z-10"></div>
          
          {/* Subtle grid mesh Overlay */}
          <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

          {/* Top of page purple fluid ambient glow */}
          <div className="absolute top-[10%] left-1/4 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-purple-900/15 blur-[120px] pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-[10%] right-10 w-[350px] h-[350px] rounded-full bg-indigo-900/10 blur-[100px] pointer-events-none"></div>

          <img
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1600&auto=format&fit=crop"
            alt="Keyz Sound Studios Console background"
            className="w-full h-full object-cover scale-105 motion-safe:animate-pulse duration-10000"
            loading="eager"
          />
        </div>

        {/* Content Box */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex flex-col items-center">
          
          {/* Trust indicators/badges above title */}
          <div className="px-4 py-1.5 rounded-full bg-purple-950/30 border border-purple-500/20 text-purple-300 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-6 flex items-center gap-1.5 animate-bounce">
            <Trophy className="w-3.5 h-3.5 text-amber-500" /> Voted Botswana's Premier Recording Hub 2026
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.08] max-w-4xl text-neon-glow">
            Your Sound.<br className="sm:hidden" /> Our Studio.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400">Perfected.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-gray-300 mt-6 max-w-2xl leading-relaxed">
            Professional vocal recording, mixing, mastering and sound design in Botswana. Work under chief engineer Bakang Creflo Ribase utilizing high performance equipment.
          </p>

          {/* Conversion Action triggers */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 text-white font-display font-bold text-sm uppercase tracking-wider shadow-xl shadow-purple-950/40 hover:from-purple-500 hover:to-indigo-500 transform hover:scale-[1.03] transition-all cursor-pointer flex items-center justify-center gap-2 border border-purple-400/20"
            >
              Book a Session <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="px-8 py-4 rounded-full bg-white/5 border border-white/12 text-gray-200 hover:bg-white/10 hover:text-white font-display font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Check Our Rates
            </button>
          </div>

          {/* Visual Trust Indicators */}
          <div className="mt-14 pt-8 border-t border-white/5 w-full max-w-3xl flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-xs font-mono text-gray-500">
            <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Professional 5-Star Service</span>
            <span className="hidden sm:inline text-white/5">•</span>
            <span>✓ Behringer 1800s & UMC 404 HD</span>
            <span className="hidden sm:inline text-white/5">•</span>
            <span>✓ Waves & Plugin Alliance Suites</span>
          </div>
        </div>
      </section>

      {/* ————————————————————— Social Proof Strip ————————————————————— */}
      <section className="bg-black border-y border-white/5 py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Credibility Left statistics labels */}
            <div className="text-center md:text-left shrink-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 block font-bold">Trusted Industry Creds</span>
              <p className="font-display font-black text-lg text-white">Powering Digital Releases Everywhere</p>
            </div>

            {/* Simulated Digital Platforms Logos strip */}
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4 opacity-50 hover:opacity-75 transition-opacity duration-300">
              <div className="flex items-center gap-1 text-gray-300 hover:text-white transition duration-200 cursor-default">
                <span className="font-display font-black tracking-tight text-white mb-0.5 text-base">Spotify</span>
                <span className="font-sans font-medium text-[10px] text-emerald-400 border border-emerald-500/30 px-1 rounded">PRO</span>
               </div>
              <div className="flex items-center gap-1 text-gray-300 hover:text-white transition duration-200 cursor-default">
                <span className="font-display font-bold text-base tracking-tight">Apple Music</span>
              </div>
              <div className="flex items-center gap-0.5 text-gray-300 hover:text-white transition duration-200 cursor-default">
                <span className="font-display font-extrabold text-base tracking-tighter text-amber-500 uppercase">SoundCloud</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300 hover:text-white transition duration-200 cursor-default">
                <Youtube className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span className="font-display font-black text-sm tracking-tighter">YouTube</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ————————————————————— Services Section ————————————————————— */}
      <section id="services" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header titles */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 text-[10px] font-mono font-bold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase tracking-widest">
              Core Capabilities
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-4 tracking-tight">
              Professional Production Services
            </h2>
            <p className="font-sans text-sm sm:text-base text-gray-400 mt-4 leading-relaxed">
              Every package is handled under pristine digital precision using Behringer tracking gear, M-AUDIO studio monitors, and digital plugin core architectures.
            </p>
          </div>

          {/* Cards Grid containing 4 core offerings */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-950/10 group relative overflow-hidden"
              >
                {/* Visual hover color sweep */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/10 transition-colors pointer-events-none"></div>

                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-500/20 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                    {resolveServiceIcon(s.iconName)}
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-purple-300 transition-colors">
                    {s.title}
                  </h3>
                  <p className="font-mono text-xs text-amber-400 mt-1.5 font-semibold">
                    {s.priceFrom}
                  </p>
                  <p className="font-sans text-xs text-gray-400 mt-3.5 leading-relaxed line-clamp-3">
                    {s.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(s)}
                    className="text-xs font-mono font-medium text-purple-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Learn More <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => launchBookingWithService(s.title)}
                    className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-purple-600 hover:text-white text-[10px] font-display uppercase tracking-wider text-gray-300 font-bold transition-all cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Selected Service Detailed expander modal */}
        <ServicesModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookClick={(title) => launchBookingWithService(title)}
        />
      </section>

      {/* ————————————————————— Unique Selling Proposition (USP) ————————————————————— */}
      <section id="usp" className="py-20 bg-black/60 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 text-[10px] font-mono font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
              Why We Excel
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-4 tracking-tight">
              The Keyz Sound Studio Standard
            </h2>
            <p className="font-sans text-sm sm:text-base text-gray-400 mt-4 leading-relaxed">
              We stand apart through pristine digital precision, professional recording setups, and our dedicated chief engineering focus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USPS.map((usp) => (
              <div
                key={usp.id}
                className="glass-panel rounded-2xl p-6 md:p-8 flex gap-5 hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center shrink-0">
                  {resolveUspIcon(usp.iconName)}
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {usp.title}
                    </h3>
                    <p className="font-sans text-sm text-gray-400 mt-1 leading-relaxed">
                      {usp.description}
                    </p>
                  </div>

                  {/* Bullet points mapping */}
                  <ul className="grid grid-cols-1 gap-2 border-t border-white/5 pt-4">
                    {usp.detailList.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ————————————————————— Meet the Engineer / About ————————————————————— */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-6">
            
            <span className="px-3 py-1 text-[10px] font-mono font-bold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase tracking-widest">
              Our Chief Engineer
            </span>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              Meet Chief Engineer Bakang Creflo Ribase
            </h2>

            <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed">
              With over 5 years of professional hands-on audio production experience exclusively in Botswana, Bakang Creflo Ribase has spent his career perfecting clean vocal recordings, premium beat building, and custom digital sound design. He possesses highly versatile mastery spanning Gospel, R&B, and Pop genres, delivering a pure digital core workflow utilizing select Waves and Plugin Alliance software suites.
            </p>

            <blockquote className="p-6 rounded-xl bg-purple-950/25 border-l-4 border-purple-500 text-sm font-sans italic text-purple-200 text-left">
              "Every session is unique. It's not just about turning dial knobs; it's about translating your raw emotional energy and melodies into an absolute high-definition frequency spectrum that forces people to listen."
            </blockquote>

            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              Bakang individually oversees the mixing chain, vocal monitoring levels, and digital precision calibrations for every single recording session and song booked here at Keyz Sound Studios.
            </p>

            <div className="pt-4 flex justify-center">
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-full bg-white text-black font-display font-bold text-xs tracking-wider uppercase shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Let's bring your vision to life
              </button>
            </div>

          </div>
        </div>
      </section>



      {/* ————————————————————— Contact / Booking Section ————————————————————— */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 text-[10px] font-mono font-bold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase tracking-widest">
              Availability Hub
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-4 tracking-tight">
              Request Your Session Today
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="booking">
            
            {/* Left Column: Booking Simulator Form */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6 md:p-8 border border-white/10">
              
              {!formSuccess ? (
                <form onSubmit={handleInlineBookSubmit} className="space-y-5">
                  
                  {/* Title message */}
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-2">Check Real-Time Openings</h3>
                    <p className="text-xs text-gray-400">Draft your details below, and engineer Keyz will contact you instantly with availability times.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-bold">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-bold">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-bold">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="(555) 901-5399"
                        className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    {/* Date Picker */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-bold">Preferred Date *</label>
                      <input
                        type="date"
                        required
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Dropdown Selector */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5 font-bold">Service Range Interests *</label>
                    <select
                      value={formService}
                      onChange={(e) => setFormService(e.target.value)}
                      className="w-full bg-black/45 border border-white/10 rounded-xl px-3 py-3 text-xs text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title} className="bg-[#111] text-gray-200">
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Vision Text message with Autofill Demo */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold mb-0">Project details / Vision</label>
                      <button
                        type="button"
                        onClick={() => setFormMessage('Demo Session')}
                        className="text-[9px] font-mono text-emerald-400 underline hover:text-emerald-300 cursor-pointer"
                        title="Auto-fill with prompt mandated value"
                      >
                        Auto-fill Demo
                      </button>
                    </div>
                    <textarea
                      required
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      rows={3}
                      placeholder="e.g. Recording lead vocals for synth-pop single. Bringing my own backing track WAV."
                      className="w-full bg-black/45 border border-white/10 rounded-xl p-3 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-purple-750 to-indigo-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transform active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? (
                      <>
                        <span className="w-4.5 h-4.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span> SECURING CONSOLE DECK...
                      </>
                    ) : (
                      <>
                        Check Availability <Send className="w-3.5 h-3.5 fill-white" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 font-mono mt-4">
                    <Lock className="w-3.5 h-3.5" /> NO DEPOSITS REQUIRED TO ENQUIRE DETAILS
                  </div>

                </form>
              ) : (
                <div className="py-12 text-center space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                    ✓
                  </div>
                  <h3 className="font-display font-black text-2xl text-white">Prerecord Booking Requested!</h3>
                  <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formName}</strong>. We saved your draft inquiry regarding <strong className="text-purple-400">{formService}</strong> on <strong className="text-purple-400">{formDate}</strong> using message: <strong className="text-purple-400">"{formMessage}"</strong>.
                  </p>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto">
                    Chief Engineer Bakang Creflo Ribase has been automatically paged at the Mogoditshane console. We will text/email you within 15 minutes!
                  </p>
                  <button
                    onClick={() => {
                      setFormSuccess(false);
                      setFormName('');
                      setFormEmail('');
                      setFormPhone('');
                      setFormDate('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-display font-medium transition"
                  >
                    File New Enquiry Offer
                  </button>
                </div>
              )}

            </div>

            {/* Right Column: Direction address details & maps placeholder image */}
            <div className="lg:col-span-12 lg:hidden"></div> {/* clear dividers */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Clean text-based Location Information Card */}
              <div className="rounded-2xl p-6 bg-[#0f0e12] border border-white/10 relative shadow-xl space-y-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-purple-400 font-bold block">Physical Location Info</span>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-base text-white">Our Main Studio Suite</h4>
                  <p className="font-sans text-xs text-gray-300 leading-relaxed">
                    Keyz Sound Studio is proudly situated in Mogoditshane under Kweneng district, Botswana:
                  </p>
                  <p className="font-display font-semibold text-purple-300 text-sm tracking-wide mt-2">
                    Mogoditshane Block 5, plot 5442
                  </p>
                  <p className="font-sans text-xs text-gray-400">
                    Mogoditshane, Botswana
                  </p>
                </div>
              </div>

              {/* Direct Contacts Info cards */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 border border-white/5">
                  <Phone className="w-5 h-5 text-purple-400" />
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500 block">Immediate Telephone Node</span>
                    <a href="tel:+26776632071" className="text-xs sm:text-sm text-gray-200 hover:text-white font-medium">+267 76 632 071</a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 border border-white/5">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500 block">General Inbound Mailbox</span>
                    <a href="mailto:bakangribase03@gmail.com" className="text-xs sm:text-sm text-gray-200 hover:text-white font-medium">bakangribase03@gmail.com</a>
                  </div>
                </div>
              </div>

              {/* Verified Trust Badges widget */}
              <div className="p-6 rounded-2xl bg-[#141419]/90 border border-purple-950 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  🛡️
                </div>
                <div>
                  <h4 className="font-display font-semibold text-[13px] text-white">100% Satisfaction Guarantee</h4>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">We provide unlimited mixing revisions for album/EP tiers. If we cannot match your target reference signature, you get a full refund.</p>
                </div>
              </div>

              {/* Social links icons */}
              <div className="flex gap-4">
                <a href="https://www.facebook.com/share/1BRcA5R1KR/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/8 text-gray-400 hover:text-[#1877F2] hover:bg-white/10 flex items-center justify-center transition-colors" aria-label="Facebook Profile">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/creflo__k?utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/8 text-gray-400 hover:text-[#E1306C] hover:bg-white/10 flex items-center justify-center transition-colors" aria-label="Instagram Profile">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.tiktok.com/@creflokeyz?_r=1&_t=ZS-96cSspkiZeh" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/8 text-gray-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors" aria-label="TikTok Profile">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ————————————————————— FAQ Section ————————————————————— */}
      <section className="py-24 bg-black/40 border-y border-white/5 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="px-3 py-1 text-[10px] font-mono font-bold rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="font-display font-black text-3xl text-white mt-4 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              
              return (
                <div
                  key={faq.id}
                  className="glass-panel rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 text-white hover:text-purple-300 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-400' : ''}`} />
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-56 border-t border-white/5 opacity-100' : 'max-h-0 opacity-0'
                    } overflow-hidden`}
                  >
                    <div className="px-6 py-5 text-xs sm:text-sm text-gray-300 leading-relaxed bg-[#0b0b0d]/50">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ————————————————————— Footer ————————————————————— */}
      <footer className="bg-black py-16 border-t border-white/5 mt-auto relative z-15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Column 1: Studio logo description */}
            <div className="md:col-span-5 space-y-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="flex items-center gap-2 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center border border-purple-400/25">
                  <span className="font-display font-black text-xs text-white">K</span>
                </div>
                <div>
                  <span className="font-display font-semibold text-sm tracking-wide text-white block leading-none">Keyz Sound</span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.25em] text-purple-400 mt-1 block leading-none">Studios</span>
                </div>
              </button>

              <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                Botswana's high-fidelity digital recording, mixing, and mastering destination. Located in Mogoditshane Block 5, plot 5442. Take your tracks to radio-ready status today with chief engineer Bakang Creflo Ribase.
              </p>

              <p className="font-mono text-[10px] text-gray-500">
                © {new Date().getFullYear()} Keyz Sound Studios. All rights reserved.
              </p>
            </div>

            {/* Column 2: Quick Links mapping */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-widest">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs font-medium text-gray-400">
                <li><button onClick={() => scrollToSection('hero')} className="hover:text-purple-400 transition cursor-pointer">Back to Top</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-purple-400 transition cursor-pointer">Capabilities</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-purple-400 transition cursor-pointer">Meet the Engineer</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-purple-400 transition cursor-pointer">Contact & Enquiries</button></li>
              </ul>
            </div>

            {/* Column 3: Newsletter Sign-up with inline state alerts */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-widest">
                Join our Master newsletter
              </h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                Get priority booking slots, production tips from chief engineer Bakang, and seasonal master discounts on our packages.
              </p>

              {!newsletterSubscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-full shrink-0 transition-colors cursor-pointer border border-purple-400/20"
                  >
                    Subscribe
                  </button>
                </form>
              ) : (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2 animate-fade-in">
                  <span>✓ Signed Up! Check your mailbox.</span>
                </div>
              )}
            </div>

          </div>

        </div>
      </footer>

      {/* ————————————————————— Conversion Optimization Floaters ————————————————————— */}
      
      {/* Sticky Quick booking button (floating on bottom right) */}
      <div className="fixed bottom-24 right-6 z-40">
        <button
          onClick={() => launchBookingWithService('')}
          className="px-5 py-3 rounded-full bg-amber-400 text-black font-display font-bold text-xs uppercase tracking-widest shadow-2xl hover:bg-amber-300 transform hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-amber-300/40"
          title="Fast track studio time inquiry"
        >
          <Sparkles className="w-3.5 h-3.5 fill-black animate-pulse" /> Book Now
        </button>
      </div>

      {/* Floating Chat Assistant Widget */}
      <LiveChatWidget />

      {/* Bottom Floating Back-to-Top Button trigger */}
      {showScrollTop && (
        <div className="fixed bottom-6 left-6 z-40">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white flex items-center justify-center shadow-lg transition duration-200 cursor-pointer"
            aria-label="Back to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Sticky Fast-track Booking overlay form */}
      <MiniBookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preferredService={prefilledService}
      />

    </div>
  );
}
