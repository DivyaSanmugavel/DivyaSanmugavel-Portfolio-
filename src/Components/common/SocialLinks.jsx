import { Fragment } from 'react';
import { socialLinks } from '../../data/personal';

export default function SocialLinks({ variant = 'minimal', className = '' }) {
  if (variant === 'cards') {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        {socialLinks.map(({ id, label, url, icon: Icon }) => (
          <a
            key={id}
            href={url}
            {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
            aria-label={label}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/20 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-200"
          >
            <Icon size={16} className="text-amber-400" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center ${className}`}>
      {socialLinks.map(({ id, label, url, icon: Icon }, i) => (
        <Fragment key={id}>
          {i > 0 && <span className="mx-3 h-4 w-px bg-white/15" aria-hidden="true" />}
          <a
            href={url}
            {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
            aria-label={label}
            title={label}
            className="rounded-lg p-2 text-slate-300 transition hover:-translate-y-0.5 hover:text-amber-400"
          >
            <Icon size={18} />
          </a>
        </Fragment>
      ))}
    </div>
  );
}
