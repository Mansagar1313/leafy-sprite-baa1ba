import React, { useState } from 'react';
import { Phone, Clock, MapPin, MessageCircle, Award, Users, Calendar, ArrowRight, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  service: string;
  message: string;
  date: string;
}

const services = [
  { title: "Wallpaper", desc: "Premium digital printed wallpapers for homes & offices", img: "/images/wallpaper.jpg" },
  { title: "Flex Boards & Banners", desc: "High-quality outdoor flex banners and boards", img: "/images/banner.jpg" },
  { title: "Digital Vinyl", desc: "Vehicle wraps and custom vinyl prints", img: "/images/vinyl.jpg" },
  { title: "Visiting Cards", desc: "Professional premium quality business cards", img: "/images/cards.jpg" },
  { title: "Pamphlets & Flyers", desc: "Eye-catching promotional pamphlets & flyers", img: "/images/pamphlet.jpg" },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'contact'>('home');
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Wallpaper',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    const newInquiry: Inquiry = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      date: new Date().toLocaleString('en-IN', { 
        dateStyle: 'medium', 
        timeStyle: 'short' 
      }),
    };

    setInquiries(prev => [newInquiry, ...prev]);
    setShowSuccess(true);
    
    // Reset form
    setFormData({ name: '', phone: '', service: 'Wallpaper', message: '' });
    
    // Close modal after success
    setTimeout(() => {
      setShowSuccess(false);
      setShowInquiryModal(false);
    }, 1800);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/917888317088', '_blank');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveTab(id as any);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Custom Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="44" height="44" rx="9" fill="#c2410f"/>
                  <path d="M12 11.5H21.5V32.5H12V11.5Z" fill="white"/>
                  <path d="M23 11.5H32.5V21H23V11.5Z" fill="white"/>
                  <path d="M23 23H32.5V32.5H23V23Z" fill="white"/>
                  <circle cx="32.5" cy="32.5" r="1.8" fill="#c2410f"/>
                </svg>
              </div>
              <div>
                <div className="font-semibold text-2xl tracking-[-1.5px] leading-none">MR SINGH ARTS</div>
                <div className="text-[10px] text-orange-500/70 tracking-[1.5px] -mt-px">DIGITAL PRINTING</div>
              </div>
            </div>
            <div className="hidden md:block pl-3 border-l border-zinc-800 text-xs text-zinc-500 tracking-widest">www.mrsingharts.com</div>
          </div>

          <div className="flex items-center gap-9 text-sm font-medium">
            <button onClick={() => scrollToSection('home')} className={`hover:text-orange-400 transition-colors ${activeTab === 'home' ? 'text-orange-400' : 'text-zinc-400'}`}>Home</button>
            <button onClick={() => scrollToSection('services')} className={`hover:text-orange-400 transition-colors ${activeTab === 'services' ? 'text-orange-400' : 'text-zinc-400'}`}>Services</button>
            <button onClick={() => scrollToSection('contact')} className={`hover:text-orange-400 transition-colors ${activeTab === 'contact' ? 'text-orange-400' : 'text-zinc-400'}`}>Contact</button>
            <button 
              onClick={() => setShowInquiryModal(true)}
              className="px-6 py-2.5 bg-white text-zinc-950 rounded-full font-semibold flex items-center gap-2 hover:bg-orange-500 hover:text-white transition-all active:scale-[0.985]"
            >
              Send Inquiry <Send size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="pt-20 relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img src="/images/hero.jpg" alt="Mr Singh Arts Printing Shop" className="absolute inset-0 w-full h-full object-cover opacity-75" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-zinc-950" />
        </div>
        
        <div className="relative z-10 max-w-4xl px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-white/10 text-xs tracking-[3px] mb-4">ESTABLISHED JANUARY 2018</div>
          <h1 className="text-7xl md:text-[92px] font-semibold tracking-[-5.2px] leading-none mb-4">MR SINGH ARTS</h1>
          <p className="text-2xl md:text-3xl tracking-tight text-orange-400 font-light mb-8">Digital Printing Experts • Rajpura</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollToSection('services')} className="group px-9 py-4 bg-white text-black font-semibold rounded-full flex items-center justify-center gap-3 hover:bg-orange-500 hover:text-white transition-all text-lg">
              EXPLORE SERVICES <ArrowRight className="group-hover:translate-x-0.5 transition" />
            </button>
            <button onClick={openWhatsApp} className="px-9 py-4 border-2 border-white/70 hover:bg-white hover:text-black font-semibold rounded-full flex items-center justify-center gap-3 transition-all text-lg">
              <MessageCircle size={22} /> CHAT ON WHATSAPP
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-xs tracking-[4px] flex items-center gap-2 text-white/60">
          SCROLL TO DISCOVER <div className="h-px w-8 bg-white/30" />
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-zinc-900 py-5 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-14 gap-y-3 text-sm text-zinc-400">
          <div className="flex items-center gap-2"><Award className="text-orange-500" size={18}/> 7+ YEARS EXCELLENCE</div>
          <div className="flex items-center gap-2"><Users className="text-orange-500" size={18}/> 3500+ SATISFIED CUSTOMERS</div>
          <div className="flex items-center gap-2"><Calendar className="text-orange-500" size={18}/> OPEN 7 DAYS A WEEK</div>
        </div>
      </div>

      {/* ABOUT */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-14 text-center">
        <div className="uppercase tracking-[4px] text-xs text-orange-500 mb-3">SINCE JANUARY 2018</div>
        <h2 className="text-6xl tracking-[-2.5px] font-semibold mb-6">Premium Digital Printing in Rajpura</h2>
        <p className="max-w-2xl mx-auto text-xl text-zinc-400">From stunning wallpapers to eye-catching flex banners, visiting cards, and high-quality vinyl prints — we deliver excellence with every print.</p>
      </div>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-zinc-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="text-orange-500 text-sm tracking-[3px]">WHAT WE OFFER</div>
              <div className="text-6xl tracking-[-2.2px] font-semibold">Our Services</div>
            </div>
            <button onClick={() => setShowInquiryModal(true)} className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-orange-400 transition">REQUEST QUOTE <ArrowRight size={16}/></button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -8 }} 
                className="group bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/80" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="font-semibold tracking-tight text-3xl mb-3">{service.title}</div>
                  <p className="text-zinc-400 flex-1">{service.desc}</p>
                  <button onClick={() => { setFormData(prev => ({...prev, service: service.title})); setShowInquiryModal(true); }} className="mt-6 text-sm flex items-center gap-2 text-orange-400 font-medium hover:text-orange-300">
                    GET THIS PRINTED <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & HOURS */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-x-16 gap-y-12">
        <div className="md:col-span-3">
          <div className="text-sm tracking-[3px] text-orange-500 mb-3">VISIT OUR SHOP</div>
          <div className="font-semibold text-5xl tracking-[-1.6px] leading-none mb-8">Shop No. 71-72,<br />Bhogla Road, Rajpura</div>
          
          <div className="flex items-start gap-4 text-lg text-zinc-300">
            <MapPin className="mt-1 text-orange-500 flex-shrink-0" size={26} />
            <div>
              Rajpura, Punjab 140401<br />
              <span className="text-sm text-zinc-500">Punjab, India</span>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 p-9 rounded-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="text-orange-500" /> 
            <div className="font-semibold tracking-tight text-3xl">Opening Hours</div>
          </div>
          <div className="space-y-4 text-lg">
            {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day, i) => (
              <div key={i} className="flex justify-between border-b border-zinc-800 pb-3 text-zinc-300">
                <span>{day}</span>
                <span className="font-medium text-white">09:00 – 20:00</span>
              </div>
            ))}
          </div>
          <div className="pt-6 text-xs text-emerald-400 tracking-widest">OPEN EVERY DAY • NO HOLIDAYS</div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-black py-20 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-orange-500 tracking-[3px] text-sm mb-4">GET IN TOUCH</div>
          <h3 className="font-semibold text-7xl tracking-[-3px] mb-4">Let's Print Something Great</h3>
          <p className="text-zinc-400 text-xl mb-9">Reach us directly on WhatsApp or send an inquiry online.</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={openWhatsApp} className="flex-1 sm:flex-none px-10 py-5 bg-[#25D366] hover:bg-[#20BD5A] transition text-lg font-semibold rounded-2xl flex items-center justify-center gap-3">
              <MessageCircle size={23} /> WHATSAPP: 078883 17088
            </button>
            <button onClick={() => setShowInquiryModal(true)} className="flex-1 sm:flex-none px-10 py-5 border border-white/60 hover:bg-white hover:text-black transition text-lg font-semibold rounded-2xl">
              SEND ONLINE INQUIRY
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 py-9 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-y-4 text-sm text-zinc-500">
          <div>© Mr Singh Arts • Digital Printing • Rajpura, Punjab</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="font-medium text-white">www.mrsingharts.com</span>
            <a href="tel:07888317088" className="hover:text-white transition">078883 17088</a>
            <button onClick={openWhatsApp} className="hover:text-white transition">WhatsApp</button>
          </div>
        </div>
      </footer>

      {/* INQUIRY MODAL */}
      <AnimatePresence>
        {showInquiryModal && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setShowInquiryModal(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ ease: [0.22,1,0.36,1] }}
              onClick={e => e.stopPropagation()} 
              className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-3xl p-9 relative"
            >
              <button onClick={() => setShowInquiryModal(false)} className="absolute top-7 right-7 text-zinc-400 hover:text-white"><X size={22}/></button>
              
              <div className="text-4xl tracking-tight font-semibold mb-1">Send Inquiry</div>
              <div className="text-zinc-400 mb-9">We usually respond within minutes on WhatsApp</div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} required className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-6 py-4 placeholder:text-zinc-500 focus:outline-none focus:border-orange-600" />
                
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} required className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-6 py-4 placeholder:text-zinc-500 focus:outline-none focus:border-orange-600" />

                <select name="service" value={formData.service} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-600">
                  {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>

                <textarea name="message" placeholder="Describe your requirement..." rows={4} value={formData.message} onChange={handleInputChange} required className="w-full resize-y bg-zinc-950 border border-zinc-700 rounded-3xl px-6 py-4 placeholder:text-zinc-500 focus:outline-none focus:border-orange-600" />

                <button type="submit" className="mt-2 w-full bg-orange-600 hover:bg-orange-500 transition py-4 rounded-2xl font-semibold text-lg tracking-wide flex items-center justify-center gap-2">
                  SUBMIT INQUIRY <Send size={19} />
                </button>
              </form>

              {/* Show recent inquiries count */}
              {inquiries.length > 0 && (
                <div className="text-[10px] text-center text-zinc-500 mt-6 tracking-widest">YOU HAVE SENT {inquiries.length} INQUIRIES</div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[80] bg-emerald-600 text-white px-9 py-4 rounded-2xl flex items-center gap-3 shadow-xl">
            <div>Thank you! Your inquiry has been received.</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <button onClick={openWhatsApp} className="fixed bottom-8 right-8 bg-[#25D366] hover:bg-[#128C7E] text-white w-16 h-16 flex items-center justify-center rounded-full shadow-2xl z-50 active:scale-95 transition">
        <MessageCircle size={30} />
      </button>
    </div>
  );
};

export default App;
