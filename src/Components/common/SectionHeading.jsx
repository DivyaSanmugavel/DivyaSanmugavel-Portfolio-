import { motion, useReducedMotion } from 'motion/react';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  const prefersReduced = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}
        >
          <span
            className="h-px w-8 bg-gradient-to-r from-transparent to-amber-400/80"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/90">
            {eyebrow}
          </span>
          <span
            className="h-px w-8 bg-gradient-to-l from-transparent to-amber-400/80"
            aria-hidden="true"
          />
        </div>
      )}

      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
