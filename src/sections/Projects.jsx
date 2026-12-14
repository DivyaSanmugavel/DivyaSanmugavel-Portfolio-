import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, FolderKanban, Lock } from 'lucide-react';
import { Github } from 'lucide-brands';
import SectionHeading from '../Components/common/SectionHeading';
import { projects } from '../data/projects';

export default function Projects() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative border-t border-white/[0.06] bg-[#0d0804] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title="Clients"
          highlight="Projects"
          subtitle="Production and client-focused full-stack applications designed for reliability, security, and real-world business workflows."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => {
            const hasLinks = Boolean(project.liveUrl || project.githubUrl);

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#140d06]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/35 hover:bg-[#191008] sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                      <FolderKanban size={13} />
                      {project.category}
                    </span>
                    <span className="text-xs font-medium tracking-wide text-slate-400">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-snug text-white transition-colors group-hover:text-amber-100 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-amber-500/15 bg-amber-500/[0.06] px-2.5 py-1 text-xs font-medium text-amber-200/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                      >
                        <ExternalLink size={14} />
                        Live Preview
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 px-4 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/10"
                      >
                        <Github size={14} />
                        Source Code
                      </a>
                    )}
                    {!hasLinks && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <Lock size={13} className="text-amber-500/60" />
                        Private Client / Internal Deployment
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
