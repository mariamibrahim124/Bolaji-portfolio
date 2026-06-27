import { useInView } from '../hooks/useInView';
import { Users, Settings, MessageSquare, Cpu } from 'lucide-react';

const categories = [
  {
    icon: Users,
    title: 'HR & People Management',
    color: 'teal',
    skills: [
      'Talent Acquisition',
      'Onboarding',
      'Performance Appraisal',
      'Employee Relations',
      'Conflict Management',
      'HR Policy Development',
    ],
  },
  {
    icon: Settings,
    title: 'Administration & Operations',
    color: 'blue',
    skills: [
      'Budget Management',
      'Vendor Relations',
      'Inventory Control',
      'Fleet Management',
      'Scheduling',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Leadership & Communication',
    color: 'emerald',
    skills: [
      'Team Leadership',
      'Stakeholder Engagement',
      'Presentation Skills',
      'Cross-functional Collaboration',
    ],
  },
  {
    icon: Cpu,
    title: 'Technical HR Skills',
    color: 'sky',
    skills: [
      'Payroll Coordination',
      'Leave Management',
      'HMO & Pension Administration',
      'HRIS',
    ],
  },
];

const colorMap: Record<string, { bg: string; badge: string; icon: string; border: string }> = {
  teal:    { bg: 'bg-teal-50',    badge: 'bg-teal-100 text-teal-800',    icon: 'bg-teal-600',   border: 'border-teal-200' },
  blue:    { bg: 'bg-blue-50',    badge: 'bg-blue-100 text-blue-800',    icon: 'bg-blue-600',   border: 'border-blue-200' },
  emerald: { bg: 'bg-emerald-50', badge: 'bg-emerald-100 text-emerald-800', icon: 'bg-emerald-600', border: 'border-emerald-200' },
  sky:     { bg: 'bg-sky-50',     badge: 'bg-sky-100 text-sky-800',      icon: 'bg-sky-600',    border: 'border-sky-200' },
};

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Expertise
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-12">
            Skills & Competencies
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {categories.map((cat, i) => {
              const colors = colorMap[cat.color];
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className={`rounded-2xl border ${colors.border} ${colors.bg} p-7 hover:shadow-lg transition-shadow duration-300`}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(16px)',
                    transition: `opacity 0.6s ease ${i * 120}ms, transform 0.6s ease ${i * 120}ms`,
                  }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-800">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className={`${colors.badge} text-xs font-medium px-3 py-1.5 rounded-full`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
