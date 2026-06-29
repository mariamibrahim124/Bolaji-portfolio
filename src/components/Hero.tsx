import { Mail, Phone, MapPin, Linkedin, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section 
    id="home"
     className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#0f766e22_0%,_transparent_60%),radial-gradient(ellipse_at_bottom_left,_#1e3a8a22_0%,_transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 48px, #ffffff08 48px, #ffffff08 49px), repeating-linear-gradient(90deg, transparent, transparent 48px, #ffffff08 48px, #ffffff08 49px)',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Profile photo */}
        <div className="mb-8  mt-10 flex justify-center">
          <div className="relative">
            <img
              src="/WhatsApp_Image_2026-05-30_at_11.40.08_PM.jpeg"
              alt="Omobolaji Adekite Oriogun"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover object-top border-4 border-teal-500/40 shadow-2xl"
            />
            <div className="absolute inset-0 rounded-full ring-2 ring-teal-400/20" />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-teal-300 text-sm font-medium tracking-wide">
            Open to Opportunities
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in-up">
          Omobolaji <br className="hidden md:block" />
          <span className="text-teal-400">Adekite Oriogun</span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl font-light mt-6 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-100">
          Strategic HR, Administrative &mdash; building people-first organisations with 10+ years of expertise across corporate, sports, and education sectors.
        </p>

        {/* Contact chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up animate-delay-200">
          <a
            href="mailto:adekitebee@gmail.com"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-full px-4 py-2 text-slate-300 text-sm transition-all duration-200"
          >
            <Mail size={14} className="text-teal-400" />
            adekitebee@gmail.com
          </a>
          <a
            href="tel:08067125445"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-full px-4 py-2 text-slate-300 text-sm transition-all duration-200"
          >
            <Phone size={14} className="text-teal-400" />
            08067125445
          </a>
          <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-slate-300 text-sm">
            <MapPin size={14} className="text-teal-400" />
            Lagos, Nigeria
          </span>
          <a
            href="https://linkedin.com/in/bolaji-o-7635b680"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-full px-4 py-2 text-slate-300 text-sm transition-all duration-200"
          >
            <Linkedin size={14} className="text-teal-400" />
            LinkedIn
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto mb-14 animate-fade-in-up animate-delay-300">
          {[
            { value: '10+', label: 'Years Experience' },
            { value: 'FCIHRM', label: 'Certified Fellow' },
            { value: '5+', label: 'Roles & Sectors' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-2xl font-bold text-teal-400">{s.value}</div>
              <div className="text-slate-400 text-xs mt-0.5 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 text-slate-400 hover:text-teal-400 transition-colors duration-200 animate-fade-in-up animate-delay-400"
        >
          <span className="text-xs tracking-widest uppercase font-medium">Explore</span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
