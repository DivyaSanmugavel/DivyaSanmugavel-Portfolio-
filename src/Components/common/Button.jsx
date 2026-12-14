export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';

  const variants = {
    primary:
      'bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-3 text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 hover:shadow-amber-400/35',
    outline:
      'border border-amber-400/50 px-5 py-2.5 text-amber-300 hover:bg-amber-400/10',
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
