import { useInView } from '../hooks/useInView';
import { Award, Clock } from 'lucide-react';

const certs = [
  {
    title: 'Professional Certificate in Business Strategy',
    acronym: 'IBS',
    issuer: 'Institute of Business Strategy (IBS)',
    credential: 'Professional Certificate in Business Strategy',
    year: '2015',
    status: 'active',
  },
  {
    title: 'Fellow, Chartered Institute of Human Resource Management',
    acronym: 'FCIHRM',
    issuer: 'Chartered Institute of Human Resource Management',
    credential: 'Fellow Status — Human Resource Management',
    year: '2025',
    status: 'active',
  },
  {
    title: 'Fellow, Chartered Institute of Public Management',
    acronym: 'FCIPM',
    issuer: 'Chartered Institute of Public Management',
    credential: 'Fellow Status — Public Management',
    year: '2025',
    status: 'active',
  },
  {
    title: 'Chartered HR Business Partner',
    acronym: 'MCIBP',
    issuer: 'HRM Professionals and Certification Institute',
    credential: 'Chartered HR Business Partner',
    year: '2025',
    status: 'active',
  },
  {
    title: 'Professional Certification — Final Examinations Stage',
    acronym: 'CIPM',
    issuer: 'The Chartered Institute of Personnel Management',
    credential: 'Professional Certification',
    year: 'In View',
    status: 'pending',
  },
];

export default function Certifications() {
  const { ref, inView } = useInView();

  return (
    <section id="certifications" className="py-24 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Credentials
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-12">
            Professional Certifications
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certs.map((c, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-6 hover:shadow-lg transition-all duration-300 ${
                  c.status === 'pending'
                    ? 'bg-amber-50 border-amber-200'
                    : 'bg-slate-50 border-slate-100 hover:border-teal-200 hover:bg-teal-50'
                }`}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(16px)',
                  transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`,
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      c.status === 'pending' ? 'bg-amber-200' : 'bg-teal-100'
                    }`}
                  >
                    {c.status === 'pending' ? (
                      <Clock size={18} className="text-amber-700" />
                    ) : (
                      <Award size={18} className="text-teal-700" />
                    )}
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      c.status === 'pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-teal-100 text-teal-700'
                    }`}
                  >
                    {c.year}
                  </span>
                </div>

                <div className="mb-1">
                  <span className={`text-xs font-bold tracking-wider uppercase ${c.status === 'pending' ? 'text-amber-600' : 'text-teal-600'}`}>
                    {c.acronym}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2">
                  {c.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">{c.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
