import { useInView } from '../hooks/useInView';
import { GraduationCap } from 'lucide-react';

const degrees = [
  {
    degree: 'Master of Business Administration (MBA)',
    institution: 'Obafemi Awolowo University',
    period: '2013 – 2015',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Arts — English & Literary Studies',
    institution: 'Adekunle Ajasin University',
    period: '2009',
    icon: '📖',
  },
];

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" className="py-24 bg-slate-50" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Education
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-12">
            Academic Background
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {degrees.map((d, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 p-8 group"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(16px)',
                  transition: `opacity 0.6s ease ${i * 150}ms, transform 0.6s ease ${i * 150}ms`,
                }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 group-hover:bg-teal-100 transition-colors flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={26} className="text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 mb-1 leading-snug">
                      {d.degree}
                    </h3>
                    <p className="text-teal-700 font-medium text-sm mb-2">{d.institution}</p>
                    <span className="inline-block bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full">
                      {d.period}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
