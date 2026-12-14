import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import SectionHeading from '../Components/common/SectionHeading';
import { Experience as experienceList } from '../data/Experience';

export default function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative border-t border-white/[0.06] bg-[#0a0602] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Career Journey"
          title="Professional"
          highlight="Experience"
          subtitle="Hands-on experience building production full-stack applications, designing REST APIs, and mentoring developers."
        />

        <div className="relative mt-12 space-y-8 border-l border-amber-500/20 pl-6 sm:ml-3 sm:pl-9">
          {experienceList.map((item, idx) => (
            <motion.article
              key={item.id || item.company}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#130c06]/85 p-6 transition-all duration-300 hover:border-amber-400/35 hover:bg-[#170f08] sm:p-7"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[43px] ${
                  item.current
                    ? 'border-amber-300 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.65)]'
                    : 'border-amber-500/50 bg-[#0a0602]'
                }`}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-amber-300/90 sm:text-base">
                    <Briefcase size={15} className="shrink-0 text-amber-400" />
                    <span>{item.company}</span>
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-300 sm:text-sm">
                  <Calendar size={14} className="text-amber-400" />
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {item.stack?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-amber-500/15 bg-amber-500/[0.06] px-2.5 py-1 text-xs font-medium text-amber-200/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
