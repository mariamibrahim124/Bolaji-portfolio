import { useInView } from '../hooks/useInView';
import { Calendar, Building2 } from 'lucide-react';

const jobs = [
  {
    title: 'Human Resources, Administrative Lead',
    company: 'Nilayo Sports Management Limited',
    period: 'Oct 2019 – Present',
    current: true,
    bullets: [
      'Founded and structured the HR department from the ground up, aligning people strategy with the company\'s mission and vision.',
      'Oversee full-cycle HR operations: recruitment, onboarding, performance appraisal, and employee relations.',
      'Manage budgets, control inventories, and optimize resource allocation to improve cost efficiency.',
      'Provide administrative support to the Finance Department, assisting with budgeting, financial reporting, and cash flow monitoring.',
      'Liaise with the finance team, external auditors, and financial institutions to support compliance and accurate financial documentation.',
      'Developed staff training programs and streamlined vendor partnerships for timely project delivery.',
    ],
  },
  {
    title: 'Administrative Officer',
    company: 'Crème de la Crème Academy',
    period: 'Jun 2013 – Sep 2019',
    current: false,
    bullets: [
      'Managed daily administrative operations including scheduling, orientation, and stakeholder communication.',
      'Coordinated payroll deductions, pension contributions, HMO enrollments, and staff leave schedules.',
      'Led academic initiatives that enhanced educational outcomes; conducted classroom observations.',
      'Served as primary contact for parents, staff, and external stakeholders.',
    ],
  },
  {
    title: 'School Administrator',
    company: 'Grove Hill Crèche & Kiddies\' School',
    period: 'Sep 2012 – May 2013',
    current: false,
    bullets: [
      'Managed staff and student activities to maintain a safe and effective learning environment.',
      'Assisted in curriculum development and built relationships with parents and community bodies.',
    ],
  },
  {
    title: 'Language Teacher',
    company: 'Eko Idyll College',
    period: 'Nov 2011 – Aug 2012',
    current: false,
    bullets: [
      'Delivered English language lessons to secondary school students and evaluated performance through assessments.',
    ],
  },
  {
    title: 'Secretary',
    company: 'Sunrise Management & Coy Ltd',
    period: 'Jan 2011 – Oct 2011',
    current: false,
    bullets: [
      'Managed document systems, administrative procedures, meeting minutes, and staff rosters.',
      'Served as primary contact for clients and ensured efficient daily operations.',
    ],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 bg-slate-50" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-teal-500" />
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Experience
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-12">
            Career Journey
          </h2>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-6 bottom-0 w-px bg-teal-100 hidden md:block" />

            <div className="space-y-10">
              {jobs.map((job, i) => (
                <div
                  key={i}
                  className="relative flex gap-0 md:gap-10"
                  style={{
                    transitionDelay: `${i * 100}ms`,
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(16px)',
                    transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`,
                  }}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-shrink-0 flex-col items-center mt-1.5">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-slate-50 ${
                        job.current
                          ? 'bg-teal-600 ring-teal-100'
                          : 'bg-white border-2 border-teal-200'
                      }`}
                    >
                      <Building2 size={16} className={job.current ? 'text-white' : 'text-teal-500'} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">
                          {job.title}
                        </h3>
                        <p className="text-teal-700 font-medium text-sm">{job.company}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {job.current && (
                          <span className="bg-teal-100 text-teal-700 text-xs font-semibold px-2.5 py-1 rounded-full mr-2">
                            Current
                          </span>
                        )}
                        <Calendar size={14} className="text-slate-400" />
                        <span className="text-slate-500 text-sm">{job.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
