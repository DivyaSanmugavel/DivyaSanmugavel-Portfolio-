// src/Components/ui/Monogram.jsx — the designed "DS" brand mark.
//
// One component, two sizes:
//   <Monogram size="sm" />  -> navbar logo badge
//   <Monogram size="lg" />  -> hero medallion (above the greeting line)
//
// The design (not plain text):
//   1. soft gold halo behind everything
//   2. DOUBLE DIAMOND frame — two nested squares rotated 45°, gold
//      borders + faint gold fill, so the mark reads like a luxury
//      monogram stamp. The letters stay upright (only the frames turn).
//   3. the initials in a gold gradient, heavy italic
//   4. a tiny sparkle on the top-right corner
//   5. size "lg" only: a slow-spinning dashed orbit ring around the
//      diamond, like a rotating seal.
//
// MOTION (the INITIALS spin — the diamond frames stay still):
//   - ONE full 360° spin right at page load (rotates from the starting)
//   - ONE more spin 6s after load, then a spin EVERY 5s — automatic
//   - every hover OR TOUCH on the badge = one more 360° spin
// HOW: each spin REMOUNTS the letters with a new React `key`, and the
// fresh element runs a plain declarative animate 0° -> 360°. This is
// deliberately NOT useAnimationControls — controls can lose their
// subscription when React StrictMode's dev double-mount interrupts the
// first animation, which silently kills every later spin. A declarative
// animate on a fresh element always runs.
//
// Data comes from personal.initials — change 'DS' there and both
// places update automatically.
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { personal } from '../../data/personal';

// size presets — every value is a Tailwind class string
const PRESETS = {
  sm: {
    wrap: 'h-11 w-11',
    halo: 'inset-0',
    frame: 'inset-[6px]',
    frameInner: 'inset-[13px]',
    letters: 'text-[13px]',
    sparkle: 'absolute -right-1 -top-1 text-amber-300',
    sparkSize: 10,
    orbit: 'hidden',
  },
  lg: {
    wrap: 'h-24 w-24',
    halo: 'inset-0',
    frame: 'inset-[16px]',
    frameInner: 'inset-[28px]',
    letters: 'text-2xl sm:text-3xl',
    sparkle: 'absolute -right-2 -top-2 text-amber-300',
    sparkSize: 15,
    orbit: 'inset-[-7px]',
  },
};

export default function Monogram({ size = 'sm' }) {
  const p = PRESETS[size];
  // each spin = { key: remount counter, duration: seconds }
  // key=0 runs the opening spin on mount — the letters rotate from
  // the very start, no waiting.
  const [spin, setSpin] = useState({ key: 0, duration: 1.6 });
  const spinEndsAt = useRef(0);
  const prefersReduced = useReducedMotion();

  // trigger one full turn — guarded so a spin in flight can't restart
  const spinOnce = (duration) => {
    const now = Date.now();
    if (now < spinEndsAt.current) return;
    spinEndsAt.current = now + duration * 1000;
    setSpin((s) => ({ key: s.key + 1, duration }));
  };

  // every hover OR touch on the badge = one more full turn
  const spinOnHover = () => spinOnce(0.9);

  // THE AUTOMATIC SCHEDULE — the mount spin happens via key=0; then
  // ONE more spin 6s after load, and after that a spin EVERY 5s,
  // forever. Skipped when the user prefers reduced motion (hover and
  // touch spins still work).
  useEffect(() => {
    if (prefersReduced) return;
    let iv = 0;
    const t6 = setTimeout(() => {
      spinOnce(1.6);
      iv = setInterval(() => spinOnce(1.6), 5000);
    }, 6000);
    return () => {
      clearTimeout(t6);
      clearInterval(iv);
    };
  }, [prefersReduced]);

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${p.wrap}`}
      onMouseEnter={spinOnHover}
      onTouchStart={spinOnHover}
    >
      {/* 1 — soft gold halo */}
      <span
        aria-hidden="true"
        className={`absolute ${p.halo} rounded-full bg-amber-400/25 blur-lg`}
      />

      {/* 5 — slow-spinning dashed orbit ring (hero medallion only) */}
      <motion.span
        aria-hidden="true"
        className={`absolute ${p.orbit} rounded-full border border-dashed border-amber-400/40`}
        animate={size === 'lg' ? { rotate: 360 } : undefined}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      />

      {/* 2 — double diamond frame (squares rotated 45°; corners stay sharp) */}
      <span
        aria-hidden="true"
        className={`absolute ${p.frame} rotate-45 rounded-[3px] border border-amber-400/70 bg-gradient-to-br from-amber-400/15 via-amber-400/5 to-transparent shadow-[0_0_18px_rgba(245,158,11,0.30)] transition-transform duration-500 group-hover:rotate-[50deg]`}
      />
      <span
        aria-hidden="true"
        className={`absolute ${p.frameInner} rotate-45 rounded-[2px] border border-amber-300/30 transition-transform duration-500 group-hover:rotate-[40deg]`}
      />

      {/* 3 — the initials, gold gradient + heavy italic.
          The `key` remounts the letters on every spin; each fresh mount
          animates 0° -> 360° once. key=0 (initial render) gives the
          opening spin — the badge rotates right from the starting. */}
      <motion.span
        key={spin.key}
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: spin.duration, ease: 'easeInOut' }}
        className="relative bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500 bg-clip-text font-black italic tracking-tight text-transparent drop-shadow-[0_0_6px_rgba(245,158,11,0.45)]"
      >
        {personal.initials}
      </motion.span>

      {/* 4 — corner sparkle (lucide icon, like every icon in the project) */}
      <Sparkles size={p.sparkSize} className={p.sparkle} />
    </span>
  );
}