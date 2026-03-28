import { motion } from "motion/react";
import { 
  Code2, 
  Layout, 
  Smartphone, 
  Zap, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Instagram,
  ExternalLink,
  Menu,
  X,
  MessageSquare,
  MessageCircle
} from "lucide-react";
import React, { useState, useEffect } from "react";

// --- Components ---

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/355697576155"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors"
      title="Na kontaktoni në WhatsApp"
    >
      <MessageCircle size={32} fill="currentColor" />
    </motion.a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Fillimi", href: "#home" },
    { name: "Rreth Meje", href: "#about" },
    { name: "Shërbimet", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Kontakti", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="container-custom flex justify-between items-center px-6">
        <a href="#home" className="text-2xl font-display font-bold tracking-tighter">
          ANDREA<span className="text-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-zinc-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-accent transition-all duration-300"
          >
            Më Kontakto
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white border-b border-zinc-100 p-6 md:hidden flex flex-col space-y-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -z-10" />
      
      <div className="container-custom px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-wider uppercase mb-6">
            Web Developer Freelancer
          </span>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6">
            Unë krijoj website <span className="text-accent italic">moderne</span> për biznesin tuaj
          </h1>
          <p className="text-zinc-600 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            Website të shpejta, profesionale dhe të optimizuara për çdo pajisje. Ndihmoj bizneset të rriten online përmes teknologjisë.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-zinc-900 text-white px-8 py-4 rounded-full text-center font-semibold hover:bg-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            >
              Më Kontakto
            </a>
            <a 
              href="#portfolio" 
              className="border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full text-center font-semibold hover:bg-zinc-50 transition-all duration-300"
            >
              Shiko Punët
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-zinc-100">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" 
              alt="Andrea Working" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-zinc-100 z-20">
            <div className="flex items-center gap-4">
              <div className="bg-accent/10 p-3 rounded-full">
                <Zap className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Përvoja</p>
                <p className="text-xl font-bold">5+ Vite</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-zinc-50">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">Rreth Meje</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 leading-tight">
              Pasioni im është të ndërtoj zgjidhje digjitale që funksionojnë.
            </h3>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              Përshëndetje! Unë jam Andrea, një web developer freelancer me bazë në Shqipëri. Me fokus te detajet dhe performanca, unë ndihmoj bizneset lokale dhe individët të krijojnë një prezencë të fortë online.
            </p>
            <p className="text-zinc-600 mb-8 leading-relaxed">
              Besoj se çdo biznes meriton një website që jo vetëm duket bukur, por edhe gjeneron rezultate reale. Nga dizajni fillestar deri te zhvillimi i plotë, unë jam këtu për të kthyer idetë tuaja në realitet.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl font-bold text-accent mb-1">100%</h4>
                <p className="text-sm text-zinc-500">Klientë të Kënaqur</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-accent mb-1">50+</h4>
                <p className="text-sm text-zinc-500">Projekte të Përfunduara</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                alt="Andrea" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Dizajn Website-i",
      desc: "Dizajne unike dhe moderne që përshtaten me identitetin e biznesit tuaj.",
      icon: <Layout className="text-accent" size={32} />,
    },
    {
      title: "Zhvillim Website-i",
      desc: "Kodim i pastër dhe i shpejtë duke përdorur teknologjitë më të fundit.",
      icon: <Code2 className="text-accent" size={32} />,
    },
    {
      title: "Website për Biznese",
      desc: "Zgjidhje të plota për biznese të vogla dhe të mesme që duan të rriten.",
      icon: <Zap className="text-accent" size={32} />,
    },
    {
      title: "Landing Pages",
      desc: "Faqe të optimizuara për konvertim dhe fushata marketingu.",
      icon: <Smartphone className="text-accent" size={32} />,
    },
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">Shërbimet</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">Çfarë ofroj për ju</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-zinc-100 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "E-commerce Modern",
      category: "Zhvillim Web",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Agjenci Kreative",
      category: "Dizajn & Web",
      img: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Platformë Edukimi",
      category: "Aplikacion Web",
      img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Faqe për Restorant",
      category: "Landing Page",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="portfolio" className="section-padding bg-zinc-900 text-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">Portfolio</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold">Punët e mia të fundit</h3>
          </div>
          <p className="text-zinc-400 max-w-md">
            Një përzgjedhje e projekteve ku kam kombinuar dizajnin me teknologjinë për të krijuar eksperienca unike.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[16/10]">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">{project.category}</p>
                <div className="flex justify-between items-center">
                  <h4 className="text-2xl font-bold">{project.title}</h4>
                  <div className="bg-white/10 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseMe = () => {
  const reasons = [
    { title: "Dorëzim i shpejtë", desc: "Koha juaj është e çmuar. Unë respektoj gjithmonë afatet." },
    { title: "Çmime të arsyeshme", desc: "Cilësi maksimale me kosto që i përshtaten buxhetit tuaj." },
    { title: "Dizajn modern", desc: "Website që duken bukur dhe ndjekin trendet më të fundit." },
    { title: "I përshtatshëm për celular", desc: "Website-i juaj do të duket perfekt në çdo ekran." },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">Pse të më zgjidhni mua</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-8">
              Unë nuk ndërtoj vetëm website, unë ndërtoj biznese online.
            </h3>
            <div className="space-y-6">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{reason.title}</h4>
                    <p className="text-zinc-500 text-sm">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-accent/5 p-12 rounded-[3rem] border border-accent/10"
          >
            <div className="text-center">
              <div className="text-6xl font-display font-bold text-accent mb-4">98%</div>
              <p className="text-xl font-bold mb-6">Shkalla e mbajtjes së klientëve</p>
              <p className="text-zinc-600 italic">
                "Andrea bëri një punë të mrekullueshme me faqen tonë. Ishte i shpejtë, profesional dhe na dha saktësisht atë që kërkonim."
              </p>
              <div className="mt-8 flex justify-center items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-200" />
                <div className="text-left">
                  <p className="text-sm font-bold">Blerina K.</p>
                  <p className="text-xs text-zinc-500">Pronare Biznesi</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const whatsappMessage = `Përshëndetje Andrea! Unë jam ${name}. 
Email: ${email}
Mesazhi: ${message}`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/355697576155?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-zinc-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">Kontakti</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-8">Le të punojmë së bashku</h3>
            <p className="text-zinc-600 mb-10 leading-relaxed">
              Keni një projekt në mendje apo thjesht doni të rezervoni një shërbim? Plotësoni formën më poshtë dhe do të drejtoheni në WhatsApp për të biseduar.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">WhatsApp</p>
                  <a 
                    href="https://wa.me/355697576155" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-lg font-bold hover:text-[#25D366] transition-colors"
                  >
                    Dërgo Mesazh në WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Telefon</p>
                  <a href="tel:0697576155" className="text-lg font-bold hover:text-accent transition-colors">0697576155</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Vendndodhja</p>
                  <p className="text-lg font-bold">Shqipëri</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100"
          >
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="bg-accent/10 p-6 rounded-full mb-6">
                  <CheckCircle2 className="text-accent" size={48} />
                </div>
                <h4 className="text-2xl font-bold mb-2">Mesazhi u dërgua!</h4>
                <p className="text-zinc-500 mb-8">Faleminderit që më kontaktuat. Do t'ju kthej përgjigje sa më shpejt.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="text-accent font-bold hover:underline"
                >
                  Dërgo një tjetër
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Emri</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="Emri juaj"
                      className="w-full px-5 py-4 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-accent focus:ring-2 focus:ring-accent/10 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="email@shembull.com"
                      className="w-full px-5 py-4 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-accent focus:ring-2 focus:ring-accent/10 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Mesazhi</label>
                  <textarea 
                    rows={5} 
                    name="message"
                    required
                    placeholder="Si mund t'ju ndihmoj?"
                    className="w-full px-5 py-4 rounded-xl bg-zinc-50 border border-zinc-100 focus:border-accent focus:ring-2 focus:ring-accent/10 outline-none transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-zinc-900 text-white py-5 rounded-xl font-bold hover:bg-[#25D366] transition-all duration-300 shadow-lg hover:shadow-[#25D366]/20"
                >
                  Rezervo në WhatsApp
                </button>
                <p className="text-center text-xs text-zinc-400 mt-4">
                  Ose më kontaktoni direkt në <a href="https://wa.me/355697576155" className="text-accent hover:underline">WhatsApp</a> ose <a href="tel:0697576155" className="text-accent hover:underline">Telefon</a>.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-zinc-100">
      <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <a href="#home" className="text-2xl font-display font-bold tracking-tighter">
            ANDREA<span className="text-accent">.</span>
          </a>
          <p className="text-zinc-500 text-sm mt-2">© {new Date().getFullYear()} Andrea. Të gjitha të drejtat të rezervuara.</p>
          <a href="tel:0697576155" className="text-xs text-accent hover:underline mt-1 block">0697576155</a>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Github size={20} /></a>
          <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
        </div>
        
        <div className="text-sm text-zinc-500">
          I punuar me <span className="text-red-500">♥</span> në Shqipëri
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseMe />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
