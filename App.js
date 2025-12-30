import logo from "./assets/logo.jpg";
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Target, 
  Cpu, 
  Users, 
  MessageCircle, 
  Menu, 
  X, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  MapPin,
  Mail,
  Linkedin,
  Facebook
} from 'lucide-react';

const App = () => {
  const [lang, setLang] = useState('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Official Logo URL
  const logoUrl = logo;

  // Content Dictionary
  const content = {
    en: {
      nav: { home: 'Home', about: 'About', services: 'Services', portfolio: 'Portfolio', contact: 'Contact' },
      hero: {
        title: 'Strategic Precision, Sustainable Impact',
        subtitle: 'Specialized consultancy for NGOs, Startups, and Private Sector Leaders across Tanzania and Zanzibar.',
        cta: 'Book Consultation',
      },
      services: {
        title: 'Professional Solutions',
        desc: 'Bridging data intelligence and local expertise to scale your organizational reach.',
        items: [
          { title: 'Business Advisory', icon: <Users />, text: 'High-level strategic roadmaps for sustainable growth and organizational excellence.' },
          { title: 'Project Planning', icon: <Target />, text: 'Meticulous planning and execution strategies for complex regional projects.' },
          { title: 'Monitoring & Evaluation', icon: <BarChart3 />, text: 'Evidence-based assessments to maximize social impact and accountability.' },
          { title: 'AI & Data Analytics', icon: <Cpu />, text: 'Harnessing the power of predictive modeling and automation for East African markets.' }
        ]
      },
      whyUs: {
        title: 'Why Partner With A&F?',
        points: [
          'Localized TZ/ZNZ Market Insight',
          'Data-Driven Decision Frameworks',
          'Silver-Standard Professionalism',
          'Collaborative NGO & Startup Support'
        ]
      },
      stats: [
        { label: 'Completed Projects', value: '150+' },
        { label: 'Partner Organizations', value: '80+' },
        { label: 'Consultant Experts', value: '15+' }
      ],
      contact: {
        title: 'Connect With Us',
        subtitle: 'Our team is ready to support your organization\'s next strategic milestone.',
        formName: 'Full Name',
        formEmail: 'Email Address',
        formMessage: 'Project Description',
        formSubmit: 'Send Inquiry'
      },
      footer: {
        tagline: 'Leading strategic growth in Zanzibar and Dar es Salaam.'
      }
    },
    sw: {
      nav: { home: 'Mwanzo', about: 'Kuhusu', services: 'Huduma', portfolio: 'Kazi Zetu', contact: 'Wasiliana' },
      hero: {
        title: 'Mkakati Thabiti, Matokeo Endelevu',
        subtitle: 'Ushauri mahususi kwa NGO, Kampuni Chipukizi, na Viongozi wa Sekta Binafsi Tanzania na Zanzibar.',
        cta: 'Pata Ushauri',
      },
      services: {
        title: 'Suluhisho za Kitaalamu',
        desc: 'Tunaunganisha akili ya data na utaalamu wa ndani kukuza shirika lako.',
        items: [
          { title: 'Ushauri wa Biashara', icon: <Users />, text: 'Mipango ya kimkakati ya hali ya juu kwa ajili ya ukuaji endelevu na ufanisi.' },
          { title: 'Mipango ya Miradi', icon: <Target />, text: 'Upangaji makini na mbinu za utekelezaji kwa miradi tata ya kikanda.' },
          { title: 'Ufuatiliaji na Tathmini', icon: <BarChart3 />, text: 'Tathmini zenye ushahidi ili kuongeza matokeo ya kijamii na uwajibikaji.' },
          { title: 'AI na Uchambuzi wa Data', icon: <Cpu />, text: 'Kutumia nguvu ya data na otomatiki kwa ajili ya soko la Afrika Mashariki.' }
        ]
      },
      whyUs: {
        title: 'Kwanini Ushirikiane Nasi?',
        points: [
          'Uelewa Mpana wa Soko la TZ/ZNZ',
          'Mifumo ya Maamuzi ya Data',
          'Utaalamu wa Hali ya Juu',
          'Msaada kwa NGO na Startups'
        ]
      },
      stats: [
        { label: 'Miradi Iliyokamilika', value: '150+' },
        { label: 'Mashirika Washirika', value: '80+' },
        { label: 'Washauri Wataalamu', value: '15+' }
      ],
      contact: {
        title: 'Wasiliana Nasi',
        subtitle: 'Timu yetu iko tayari kusaidia hatua inayofuata ya kimkakati ya shirika lako.',
        formName: 'Jina Kamili',
        formEmail: 'Barua Pepe',
        formMessage: 'Maelezo ya Mradi',
        formSubmit: 'Tuma Ujumbe'
      },
      footer: {
        tagline: 'Tunaongoza ukuaji wa kimkakati Zanzibar na Dar es Salaam.'
      }
    }
  };

  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-600 text-white text-6xl flex items-center justify-center">
      {/* WhatsApp Floating Integration */}
      <a 
        href="https://wa.me/255717630129" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-4 border-white/20"
      >
        <MessageCircle size={28} />
      </a>

      {/* Navigation - Dark Navy & Silver Header */}
      <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6 text-white'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => scrollTo('home')}>
            <div className={`transition-all duration-500 rounded-lg overflow-hidden ${scrolled ? 'w-12 h-12 shadow-sm' : 'w-20 h-20'}`}>
              <img 
                src={logoUrl} 
                alt="A&F Logo" 
                className="w-full h-full object-contain bg-white/10"
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-black tracking-tight leading-none ${scrolled ? 'text-[#0a2351]' : 'text-white'}`}>
                A&F
              </span>
              <span className={`text-[10px] uppercase tracking-[0.3em] font-bold ${scrolled ? 'text-slate-400' : 'text-blue-200'}`}>
                Consultancy
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {Object.entries(t.nav).map(([key, value]) => (
              <button 
                key={key} 
                onClick={() => scrollTo(key)} 
                className={`text-xs uppercase tracking-[0.15em] font-bold transition-all hover:text-blue-500 relative group ${scrolled ? 'text-[#0a2351]' : 'text-white'}`}
              >
                {value}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
              </button>
            ))}
            <button 
              onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
              className={`flex items-center space-x-2 border-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${scrolled ? 'border-slate-200 text-slate-700 hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'}`}
            >
              <Globe size={14} />
              <span>{lang === 'en' ? 'SW' : 'EN'}</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-[#0a2351]' : 'text-white'}`}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center space-y-10 text-3xl font-black text-[#0a2351]">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8"><X size={36} /></button>
          <img src={logoUrl} alt="A&F Logo" className="h-14 w-auto object-contain" />
          {Object.entries(t.nav).map(([key, value]) => (
            <button key={key} onClick={() => scrollTo(key)} className="uppercase tracking-widest">{value}</button>
          ))}
          <button onClick={() => { setLang(lang === 'en' ? 'sw' : 'en'); setIsMenuOpen(false); }} className="text-sm font-bold border-2 border-slate-200 px-10 py-3 rounded-full flex items-center space-x-2">
            <Globe size={18} />
            <span>{lang === 'en' ? 'Badili kwenda Swahili' : 'Switch to English'}</span>
          </button>
        </div>
      )}

      {/* Hero Section - Deep Navy & Gradients */}
      <section id="home" className="relative h-screen flex items-center pt-20 bg-[#0a2351] overflow-hidden">
        <div className="absolute inset-0">
           {/* Modern tech background effect */}
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
           <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-blue-500/10 blur-[150px] rounded-full"></div>
           <div className="absolute inset-0 opacity-[0.05]" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-blue-200 text-[10px] font-bold uppercase tracking-[0.3em]">
               <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></span>
               Zanzibar • Dar es Salaam • Arusha
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight text-white tracking-tight">
              {t.hero.title}
            </h1>
            <p className="text-xl text-slate-300 max-w-lg leading-relaxed font-medium">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <button onClick={() => scrollTo('contact')} className="bg-white text-[#0a2351] hover:bg-slate-100 px-10 py-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all hover:-translate-y-1 shadow-2xl">
                {t.hero.cta}
              </button>
              <button onClick={() => scrollTo('services')} className="bg-white/5 hover:bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-10 py-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">
                {lang === 'en' ? 'Our Services' : 'Huduma Zetu'}
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block relative group">
             <div className="relative z-10 p-1 bg-white/10 backdrop-blur-sm rounded-[40px] border border-white/20">
                <div className="bg-white rounded-[32px] overflow-hidden aspect-[4/5] flex items-center justify-center p-12 shadow-inner">
                   <img src={logoUrl} alt="A&F Hero Logo" className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105" />
                </div>
             </div>
             {/* Decorative Elements */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl -z-10"></div>
             <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-16 relative z-20 -mt-12 mx-6 lg:mx-20 rounded-3xl shadow-2xl border border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {t.stats.map((stat, i) => (
            <div key={i} className="px-4 py-2">
              <div className="text-5xl font-black text-[#0a2351] mb-2 tracking-tighter">{stat.value}</div>
              <div className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-xs">Expertise</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a2351] uppercase tracking-tight">{t.services.title}</h2>
            <p className="text-lg text-slate-500 font-medium">{t.services.desc}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.services.items.map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] border border-slate-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                <div className="w-16 h-16 bg-slate-50 text-[#0a2351] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#0a2351] group-hover:text-white transition-all duration-500 shadow-sm">
                  {React.cloneElement(service.icon, { size: 32, strokeWidth: 1.5 })}
                </div>
                <h3 className="text-xl font-bold text-[#0a2351] mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{service.text}</p>
                <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-500">
                   <ArrowRight className="text-blue-600" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Consistency Section */}
      <section id="about" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
             <div className="relative z-10 rounded-[48px] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                  alt="A&F Team Collaboration" 
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
             </div>
             {/* Logo Over Image Overlay */}
             <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden sm:block">
                <img src={logoUrl} alt="A&F Badge" className="w-32 h-auto" />
             </div>
          </div>
          <div className="space-y-10 order-1 lg:order-2">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">{lang === 'en' ? 'Core Values' : 'Maadili Yetu'}</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0a2351] uppercase tracking-tight leading-tight">{t.whyUs.title}</h2>
            </div>
            <div className="space-y-6">
              {t.whyUs.points.map((point, i) => (
                <div key={i} className="flex items-center space-x-6 p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg text-slate-700 font-bold">{point}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-lg italic leading-relaxed font-medium bg-[#f8fafc] p-8 rounded-[32px] border-l-[12px] border-[#0a2351]">
               “{lang === 'en' 
                ? "Our strategy is built on the intersection of deep-rooted regional insight and cutting-edge data science."
                : "Mkakati wetu umejengwa katika muungano wa uelewa wa kina wa kikanda na sayansi ya kisasa ya data."}”
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section - Navy Theme */}
      <section id="contact" className="py-32 bg-[#0a2351]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl grid lg:grid-cols-5">
            <div className="lg:col-span-2 bg-[#f8fafc] p-12 md:p-16 flex flex-col justify-between">
              <div className="space-y-12">
                <img src={logoUrl} alt="A&F Contact Logo" className="w-24 h-auto" />
                <div>
                  <h2 className="text-4xl font-black text-[#0a2351] mb-6 uppercase tracking-tight">{t.contact.title}</h2>
                  <p className="text-slate-500 font-medium">{t.contact.subtitle}</p>
                </div>
                <div className="space-y-8">
                  <div className="flex items-center space-x-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-blue-600 border border-slate-100"><MapPin size={24}/></div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Office</span>
                       <span className="text-slate-800 font-bold">Zanzibar & Dar es Salaam</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-blue-600 border border-slate-100"><Mail size={24}/></div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email</span>
                       <span className="text-slate-800 font-bold underline">info@af-consultancy.co.tz</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-12 md:p-20">
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.contact.formName}</label>
                    <input type="text" className="w-full border-b-2 border-slate-100 focus:border-blue-600 py-4 outline-none transition-all font-bold text-lg" placeholder="John Doe" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.contact.formEmail}</label>
                    <input type="email" className="w-full border-b-2 border-slate-100 focus:border-blue-600 py-4 outline-none transition-all font-bold text-lg" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.contact.formMessage}</label>
                  <textarea rows="3" className="w-full border-b-2 border-slate-100 focus:border-blue-600 py-4 outline-none transition-all font-bold text-lg resize-none" placeholder="How can we assist?"></textarea>
                </div>
                <button className="bg-[#0a2351] text-white font-black text-xs uppercase tracking-[0.3em] w-full py-6 rounded-2xl hover:bg-blue-900 shadow-xl transition-all hover:-translate-y-1">
                  {t.contact.formSubmit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Professional Silver/White Theme */}
      <footer className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-20 mb-20">
            <div className="lg:col-span-2 space-y-10">
              <div className="flex items-center space-x-6 cursor-pointer" onClick={() => scrollTo('home')}>
                <img src={logoUrl} alt="A&F Branding Footer" className="w-20 h-auto" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#0a2351] tracking-tighter">A&F</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Consultancy</span>
                </div>
              </div>
              <p className="text-slate-500 max-w-sm text-lg font-medium leading-relaxed">
                {t.footer.tagline} {lang === 'en' ? 'Empowering decision-makers with evidence and strategy.' : 'Tunawawezesha wafanya maamuzi kwa ushahidi na mkakati.'}
              </p>
              <div className="flex space-x-6">
                {[Linkedin, Facebook, Globe].map((Icon, i) => (
                  <button key={i} className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#0a2351] hover:text-white hover:border-[#0a2351] transition-all duration-300 shadow-sm">
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-10 lg:col-span-2">
              <div className="space-y-8">
                <h4 className="text-[#0a2351] font-black text-[10px] uppercase tracking-[0.2em]">Quick Access</h4>
                <ul className="space-y-4 font-bold text-slate-500 text-sm">
                  {Object.entries(t.nav).map(([key, value]) => (
                    <li key={key} className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => scrollTo(key)}>{value}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <h4 className="text-[#0a2351] font-black text-[10px] uppercase tracking-[0.2em]">Contact Hub</h4>
                <ul className="space-y-4 font-bold text-slate-500 text-sm">
                   <li>Dar es Salaam, Tanzania</li>
                   <li>Zanzibar Town, TZ</li>
                   <li>+255 000 000 000</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} A&F Consultancy Tanzania.
            </p>
            <div className="flex space-x-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
               <button className="hover:text-blue-600 transition-colors">Privacy Policy</button>
               <button className="hover:text-blue-600 transition-colors">Terms of Use</button>
               <button className="hover:text-blue-600 transition-colors">TZ Portal</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;