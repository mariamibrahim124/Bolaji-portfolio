import { useInView } from '../hooks/useInView';
import { Users, TrendingUp, Award, Briefcase } from 'lucide-react';

const pillars = [
  {
    icon: Users,
    title: 'People Strategy',
    desc: 'Building HR departments from scratch and aligning talent strategy with organisational mission.',
  },
  {
    icon: TrendingUp,
    title: 'Budget & Finance Support',
    desc: 'Supporting budgeting, cash flow monitoring, documentation, and liaison with external auditors.',
  },
  {
    icon: Briefcase,
    title: 'Operations Excellence',
    desc: 'Streamlining vendor partnerships, inventory control, fleet management, and resource allocation.',
  },
  {
    icon: Award,
    title: 'Certified Expert',
    desc: 'Fellow of CIHRM and CIPM — maintaining the highest standards in HR and public management.',
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              About
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-8">
            A Leader Who Builds <br className="hidden md:block" />
            <span className="text-teal-600">People & Systems</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <p className="text-slate-600 text-lg leading-relaxed mb-5">
                Strategic HR, Administrative <strong className="text-slate-800">10+ years</strong> of progressive experience across sports management, education, and corporate sectors.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Proven track record in building HR departments from scratch, leading cross-functional teams, managing budgets, and providing administrative support to finance operations while driving organisational efficiency.
              </p>
              <p className="text-slate-600 leading-relaxed">
                A certified HR professional (FCIHRM, FCIPM) with deep expertise in talent acquisition, employee relations, performance management, and organisational development.
              </p>
            </div>

            <div className="relative">
              <img
                src="/WhatsApp_Image_2026-05-30_at_11.40.08_PM.jpeg"
                alt="Omobolaji Adekite Oriogun"
                className="rounded-2xl object-cover object-top w-full h-72 shadow-xl"
              />
              <div className="absolute -bottom-5 -left-5 bg-teal-600 text-white rounded-xl px-5 py-3 shadow-lg">
                <div className="font-serif text-2xl font-bold">10+</div>
                <div className="text-teal-100 text-xs">Years of Excellence</div>
              </div>
            </div>
          </div>

          {/* Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="group p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-teal-50 hover:border-teal-200 transition-all duration-300"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-100 group-hover:bg-teal-200 flex items-center justify-center mb-4 transition-colors duration-300">
                    <Icon size={20} className="text-teal-700" />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">{p.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
