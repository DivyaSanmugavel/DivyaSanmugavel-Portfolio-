import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Code2,
  Database,
  GraduationCap,
  Layout,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import SectionHeading from '../Components/common/SectionHeading';
import { skillCategories } from '../data/skills';
import { certifications, education } from '../data/certifications';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  security: ShieldCheck,
  tools: Wrench,
  other: Sparkles,
};

export default function Skillcer() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative border-t border-white/[0.06] bg-[#0a0602] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="Skills &"
          highlight="Certifications"
          subtitle="Core technologies, security practices, deployment tools, and credentials from my full-stack engineering background."
        />

        {/* Technical Skills Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isLastOdd =
              idx === skillCategories.length - 1 && skillCategories.length % 3 === 1;

            return (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                className={`rounded-2xl border border-white/[0.08] bg-[#130c06]/85 p-5 transition-all duration-300 hover:border-amber-400/35 hover:bg-[#170f08] sm:p-6 ${
                  isLastOdd ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/35 hover:text-amber-200 sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications & Education */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Certifications */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#160e07] to-[#110a04] p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/15 text-amber-300">
                <Award size={20} />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  Certifications
                </h3>
                <p className="text-xs text-slate-400">
                  Verified specialization credentials
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-amber-400/30"
                >
                  <p className="text-base font-semibold text-amber-200">
                    {cert.title}
                  </p>
                  {cert.focus && (
                    <p className="mt-1 text-sm text-slate-400">{cert.focus}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="rounded-2xl border border-white/[0.08] bg-[#130c06]/85 p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                <GraduationCap size={20} />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  Education
                </h3>
                <p className="text-xs text-slate-400">Academic background</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    {/* <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                      {edu.score}
                    </span> */}
                    <span className="text-xs text-slate-400">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
