import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'adekitebee@gmail.com',
    href: 'mailto:adekitebee@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '08067125445',
    href: 'tel:08067125445',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lagos, Nigeria',
    href: null,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'bolaji-o-7635b680',
    href: 'https://linkedin.com/in/bolaji-o-7635b680',
  },
];

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <section id="contact" className="py-24 bg-slate-900" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">
              Get In Touch
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Connect
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-xl">
            Available for senior HR, administrative, and strategic leadership roles. Reach out through any channel below.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div
                  className={`group rounded-2xl border border-slate-700 bg-slate-800/60 hover:bg-slate-800 hover:border-teal-500/40 p-6 transition-all duration-300 ${item.href ? 'cursor-pointer' : ''}`}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(16px)',
                    transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`,
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                      <Icon size={18} className="text-teal-400" />
                    </div>
                    {item.href && (
                      <ArrowUpRight
                        size={16}
                        className="text-slate-500 group-hover:text-teal-400 transition-colors"
                      />
                    )}
                  </div>
                  <p className="text-slate-500 text-xs mb-1 uppercase tracking-wide font-medium">
                    {item.label}
                  </p>
                  <p className="text-white font-medium text-sm break-all">{item.value}</p>
                </div>
              );

              return item.href ? (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-serif text-white text-lg font-semibold">O. A. Oriogun</p>
            <p className="text-slate-500 text-sm text-center">
              &copy; {new Date().getFullYear()} Omobolaji Adekite Oriogun. All rights reserved.
            </p>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-slate-400 text-sm">Open to Opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
