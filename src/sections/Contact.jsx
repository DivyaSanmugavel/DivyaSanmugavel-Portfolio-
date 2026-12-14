import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import SectionHeading from '../Components/common/SectionHeading';
import { personal } from '../data/personal';

export default function Contact() {
  const prefersReduced = useReducedMotion();
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  };

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      id: 'location',
      label: 'Location',
      value: personal.location,
      icon: MapPin,
      copyable: false,
    },
  ];

  return (
    <div className="relative border-t border-white/[0.06] bg-[#0d0804] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow="Get In Touch"
          title="Contact"
          highlight="Me"
          subtitle="Open to full-stack software engineering roles, collaborative builds, and technical discussions. Reach out directly anytime."
        />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto mt-12 max-w-xl rounded-2xl border border-white/[0.08] bg-[#140d06]/90 p-6 text-center sm:p-8"
        >
          {personal.availabileForWork && (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for opportunities
            </div>
          )}

          <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
            Let&apos;s build something reliable together
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            Feel free to contact me directly via email for opportunities or collaborations.
          </p>

          <div className="mx-auto mt-6 max-w-md space-y-3.5">
            {contactItems.map(({ id, label, value, href, icon: Icon, copyable }) => (
              <div
                key={id}
                className="flex flex-col items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-center transition hover:border-amber-400/35"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                  <Icon size={18} />
                </span>

                <div className="w-full min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-amber-300 sm:text-base"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                      {value}
                    </p>
                  )}
                </div>

                {copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(value, id)}
                    aria-label={`Copy ${label}`}
                    title={`Copy ${label}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
                  >
                    {copiedField === id ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
