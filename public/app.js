import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Leaf, Sparkles, Wind, MapPin, 
  Phone, Mail, Calendar, CheckCircle, ArrowRight,
  Instagram, Facebook, Award
} from "lucide-react";

const TREATMENTS = [
  {
    id: "traditional-thai",
    title: "Traditional Thai Ritual",
    duration: "90 min",
    price: "$145",
    description: "Ancient healing arts combining rhythmic pressure, yoga-like stretching, and energy work to restore flow.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "aromatherapy",
    title: "Lotus Aromatherapy",
    duration: "60 min",
    price: "$120",
    description: "Indulgent essential oil massage using custom-blended Thai botanicals to soothe the nervous system.",
    image: "https://images.unsplash.com/photo-1614308413233-a3fda199f36f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "herbal-compress",
    title: "Herbal Compress Therapy",
    duration: "100 min",
    price: "$180",
    description: "Hot compresses filled with organic Thai herbs applied to the body to relieve deep muscular tension.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800"
  }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 silk-transition ${isScrolled ? "bg-spa-forest/95 backdrop-blur-md py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Leaf className={`w-8 h-8 ${isScrolled ? "text-spa-gold" : "text-spa-gold"}`} />
          <span className={`text-2xl font-serif tracking-widest uppercase ${isScrolled ? "text-spa-cream" : "text-white"}`}>Lotus</span>
        </div>

        <div className="hidden md:flex gap-10 items-center text-sm font-sans tracking-widest uppercase">
          {["Treatments", "Philosophy", "Gallery", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`${isScrolled ? "text-spa-cream/80 hover:text-spa-gold" : "text-white/80 hover:text-spa-gold"} silk-transition`}
            >
              {item}
            </a>
          ))}
          <button className="bg-spa-gold text-spa-forest px-6 py-2 rounded-full font-bold hover:bg-spa-cream silk-transition">
            Book Now
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-spa-forest z-[60] flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-spa-gold" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            {["Treatments", "Philosophy", "Gallery", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-3xl font-serif text-spa-cream hover:text-spa-gold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=2000" 
        className="w-full h-full object-cover"
        alt="Spa Background"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-spa-forest/60 via-spa-forest/40 to-spa-forest/80" />
    </div>

    <div className="relative z-10 text-center px-6 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="text-spa-gold tracking-[0.4em] uppercase text-sm mb-4 block font-sans font-bold">
          Sacred Thai Wellness
        </span>
        <h1 className="text-5xl md:text-8xl font-serif text-spa-cream mb-8 leading-tight">
          Find Your Inner <br /> <span className="italic">Serenity</span>
        </h1>
        <p className="text-lg md:text-xl text-spa-cream/80 mb-12 font-sans max-w-2xl mx-auto">
          Experience the art of traditional Thai healing in a sanctuary designed for profound renewal and luxury.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button className="bg-spa-gold text-spa-forest px-10 py-4 rounded-full text-lg font-bold hover:bg-spa-cream silk-transition shadow-2xl">
            View Treatments
          </button>
          <button className="border border-spa-cream/30 text-spa-cream px-10 py-4 rounded-full text-lg font-bold hover:bg-spa-cream/10 silk-transition backdrop-blur-sm">
            Our Philosophy
          </button>
        </div>
      </motion.div>
    </div>

    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-spa-gold/50"
    >
      <div className="w-px h-16 bg-gradient-to-b from-spa-gold to-transparent" />
    </motion.div>
  </section>
);

const TreatmentGrid = () => (
  <section id="treatments" className="py-24 bg-spa-cream">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-serif text-spa-forest mb-6">Signature Rituals</h2>
        <div className="w-24 h-px bg-spa-gold mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {TREATMENTS.map((treatment, idx) => (
          <motion.div 
            key={treatment.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden mb-6 aspect-[4/5] rounded-2xl shadow-xl">
              <img 
                src={treatment.image} 
                alt={treatment.title}
                className="w-full h-full object-cover silk-transition group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-spa-forest/20 group-hover:bg-spa-forest/10 silk-transition" />
              <div className="absolute top-6 left-6 bg-spa-forest/80 backdrop-blur-sm text-spa-gold px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                {treatment.duration}
              </div>
            </div>
            <h3 className="text-2xl font-serif text-spa-forest mb-2 flex justify-between items-baseline">
              {treatment.title}
              <span className="text-lg text-spa-gold italic">{treatment.price}</span>
            </h3>
            <p className="text-spa-forest/70 font-sans leading-relaxed mb-6">
              {treatment.description}
            </p>
            <button className="flex items-center gap-2 text-spa-gold font-bold uppercase text-xs tracking-widest hover:gap-4 silk-transition">
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const BookingForm = () => {
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: TREATMENTS[0].title,
    date: "",
    message: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("./api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) setStatus("success");
      else setStatus("error");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-spa-forest relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <Leaf className="w-full h-full text-spa-gold rotate-45" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <span className="text-spa-gold tracking-[0.3em] uppercase text-xs mb-4 block font-bold">
            Reservation
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-spa-cream mb-8 leading-tight">
            Reserve Your <br /> <span className="italic text-spa-gold">Ritual</span>
          </h2>
          <p className="text-spa-cream/60 mb-12 text-lg max-w-md">
            Our sanctuary is in high demand. We recommend booking your session at least 48 hours in advance to ensure availability.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: MapPin, text: "78 Lotus Garden Lane, Chiang Mai, TH" },
              { icon: Phone, text: "+66 53 123 4567" },
              { icon: Mail, text: "rituals@lotusthaispa.com" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-spa-cream/80">
                <item.icon className="w-5 h-5 text-spa-gold" />
                <span className="font-sans tracking-wide">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-spa-moss p-10 rounded-3xl border border-spa-gold/20 shadow-2xl">
          {status === "success" ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle className="w-20 h-20 text-spa-gold mx-auto mb-6" />
              <h3 className="text-3xl font-serif text-spa-cream mb-4">Inquiry Received</h3>
              <p className="text-spa-cream/60 mb-8">Our wellness coordinator will contact you shortly to confirm your booking and sync your request with our system.</p>
              <button 
                onClick={() => setStatus("idle")}
                className="text-spa-gold border border-spa-gold/30 px-8 py-2 rounded-full hover:bg-spa-gold/10 silk-transition"
              >
                Book Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-spa-gold mb-2 font-bold">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-spa-forest/50 border border-spa-gold/30 rounded-lg p-3 text-spa-cream focus:outline-none focus:border-spa-gold transition-all"
                    placeholder="Somsak Lee"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-spa-gold mb-2 font-bold">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-spa-forest/50 border border-spa-gold/30 rounded-lg p-3 text-spa-cream focus:outline-none focus:border-spa-gold transition-all"
                    placeholder="lee@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-spa-gold mb-2 font-bold">Select Treatment</label>
                <select 
                  className="w-full bg-spa-forest/50 border border-spa-gold/30 rounded-lg p-3 text-spa-cream focus:outline-none focus:border-spa-gold transition-all appearance-none"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  {TREATMENTS.map(t => <option key={t.id}>{t.title}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-spa-gold mb-2 font-bold">Preferred Date</label>
                <input 
                  required
                  type="date" 
                  className="w-full bg-spa-forest/50 border border-spa-gold/30 rounded-lg p-3 text-spa-cream focus:outline-none focus:border-spa-gold transition-all"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-spa-gold mb-2 font-bold">Personal Notes (Optional)</label>
                <textarea 
                  rows="3"
                  className="w-full bg-spa-forest/50 border border-spa-gold/30 rounded-lg p-3 text-spa-cream focus:outline-none focus:border-spa-gold transition-all"
                  placeholder="Tell us about any specific areas of focus or allergies..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                disabled={status === "loading"}
                className="w-full bg-spa-gold text-spa-forest py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-spa-cream silk-transition disabled:opacity-50"
              >
                {status === "loading" ? "Confirming..." : "Request Appointment"}
              </button>
              
              <p className="text-[10px] text-spa-cream/40 text-center uppercase tracking-tighter">
                * Appointment requests are subject to ERPNext availability sync.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-spa-forest py-20 border-t border-spa-gold/10">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <Leaf className="w-8 h-8 text-spa-gold" />
          <span className="text-3xl font-serif tracking-widest uppercase text-spa-cream">Lotus</span>
        </div>
        <p className="text-spa-cream/50 max-w-sm mb-8 leading-relaxed">
          Lotus Thai Spa brings the ancient wisdom of Siam to the modern seeker. Our practitioners are trained in the royal traditions of Thai healing to provide an experience that is as sacred as it is restorative.
        </p>
        <div className="flex gap-6">
          <Instagram className="w-6 h-6 text-spa-gold cursor-pointer hover:text-spa-cream silk-transition" />
          <Facebook className="w-6 h-6 text-spa-gold cursor-pointer hover:text-spa-cream silk-transition" />
        </div>
      </div>

      <div>
        <h4 className="text-spa-cream font-bold uppercase tracking-widest text-xs mb-8">Sanctuary Hours</h4>
        <ul className="space-y-4 text-spa-cream/50 text-sm">
          <li className="flex justify-between"><span>Mon - Thu</span> <span className="text-spa-gold">10:00 - 20:00</span></li>
          <li className="flex justify-between"><span>Fri - Sun</span> <span className="text-spa-gold">09:00 - 22:00</span></li>
          <li className="mt-8 italic">Extended hours available for signature rituals.</li>
        </ul>
      </div>

      <div>
        <h4 className="text-spa-cream font-bold uppercase tracking-widest text-xs mb-8">Awards</h4>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Award className="w-8 h-8 text-spa-gold" />
            <span className="text-xs text-spa-cream/60 leading-tight">Best Luxury Spa <br /> 2024 SE Asia Awards</span>
          </div>
          <div className="flex items-center gap-4">
            <Sparkles className="w-8 h-8 text-spa-gold" />
            <span className="text-xs text-spa-cream/60 leading-tight">Sustainable Wellness <br /> Certified Sanctuary</span>
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-spa-gold/5 text-center">
      <p className="text-[10px] text-spa-cream/30 uppercase tracking-[0.2em]">
        © 2024 Lotus Thai Spa. Part of the Sacred Wellness Group. All Rights Reserved.
      </p>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <TreatmentGrid />
      
      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 bg-spa-forest text-spa-cream">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <Wind className="w-12 h-12 text-spa-gold mx-auto mb-8 animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">
            The Flow of <span className="italic text-spa-gold">Sen</span>
          </h2>
          <p className="text-xl text-spa-cream/70 leading-relaxed mb-12">
            In Thai tradition, the body is a landscape of energy lines called 'Sen'. Blockages in this flow lead to fatigue and discomfort. At Lotus, we don't just massage; we restore the geography of your soul through rhythmic motion and sacred intention.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left mt-20">
            <div className="p-8 border border-spa-gold/20 rounded-2xl">
              <h4 className="text-spa-gold font-bold mb-4 uppercase tracking-widest text-xs">Authenticity</h4>
              <p className="text-sm text-spa-cream/50">Practitioners trained in Wat Pho traditions, bringing genuine Thai lineage to every touch.</p>
            </div>
            <div className="p-8 border border-spa-gold/20 rounded-2xl bg-spa-moss/30">
              <h4 className="text-spa-gold font-bold mb-4 uppercase tracking-widest text-xs">Organic</h4>
              <p className="text-sm text-spa-cream/50">Small-batch herbal remedies sourced from sustainable farms in Northern Thailand.</p>
            </div>
            <div className="p-8 border border-spa-gold/20 rounded-2xl">
              <h4 className="text-spa-gold font-bold mb-4 uppercase tracking-widest text-xs">Privacy</h4>
              <p className="text-sm text-spa-cream/50">Dedicated private suites for every guest, ensuring a sanctuary for your silence.</p>
            </div>
          </div>
        </div>
      </section>

      <BookingForm />
      <Footer />
    </div>
  );
};

createRoot(document.getElementById("root")).render(<App />);
