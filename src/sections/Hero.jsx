// src/sections/Hero.jsx — v6 (wide background waves + portrait halo light
// + typewriter designation, Watch Intro removed)
//
// WHAT CHANGED vs v5 (from your 3 screenshots):
//   I. WAVES -> widened into a full BACKGROUND layer like the 2nd/3rd
//      references: SIX strands now — the bright lower bundle still
//      crosses in the "eye", the right side climbs higher behind the
//      portrait, and TWO faint new strands (E, F) sweep down from the
//      upper left behind the name and merge into the main flow. The
//      whole layer sits behind text, glow and photo (z-order unchanged).
//   J. LIGHT -> stage FLOODLIGHT + SPOTLIGHT concept (v6.1, from your
//      latest screenshot): a lamp mouth just above the head, a visible
//      warm down-beam falling onto the person, a broad top-anchored
//      wash on the backdrop behind the body, soft torso fill and a
//      floor pool at the feet. All layers live INSIDE a wrapper that
//      shrink-wraps the <img> and are sized in % of it, so the light
//      is anchored to the portrait itself and can never separate from
//      it on any viewport (that was the bug in your earlier
//      screenshot).
//   K. DESIGNATION -> "Fullstack Developer" now TYPES itself out
//      character by character with a blinking gold caret (terminal
//      style, matching the binary/waves theme). Layout-safe: an
//      invisible sizer reserves the final line so nothing jumps.
//   L. WATCH INTRO button removed — only "View My Work" remains.
//
// v6.2 refinements (from your latest annotated screenshot):
//   M. DESIGNATION LOOP -> the typewriter re-runs its cycle every 15s
//      (type -> hold the full line -> retype) and the blinking caret
//      is REMOVED.
//   N. LIGHT -> two CONIC beams (a narrow bright spotlight core + a
//      wide soft floodlight) thrown from an apex above the head,
//      sized to cover the whole body like the portrait reference;
//      the old linear down-beam is gone.
//      (The navbar "DS" monogram auto-spin now lives in Monogram.jsx.)
//
// v6.3 refinements (from your two latest screenshots):
//   O. WAVES -> rebuilt as TWO broad silk RIBBONS (4 + 3 parallel
//      strands over fat blurred glow strokes) forming the wide
//      flowing bands of the torso reference — no more thin single
//      lines. Upper wisps kept.
//   P. LIGHT SHAPE -> the cone apex moved down to ~12% above the head
//      and the lamp now overlaps the top of the head, so the beams
//      visibly START on the person (the old 28% apex read as a
//      detached plume above the photo).
//   Q. RESPONSIVE -> stacked views (below lg) get tighter column gap,
//      tighter vertical margins and vh-capped photo heights, so the
//      hero fits the viewport with no huge empty stretch and no
//      cut-off portrait.
//
// Photo stays in ORIGINAL COLOR. Data comes from src/data/personal.js.
import { Fragment, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { personal, socialLinks } from '../data/personal';

/* ---------------------------------------------------------------- */
/* 1 — Binary backdrop.                                              */
/*   (a) STATIC WALL: dim 0/1 tokens covering the whole hero,         */
/*       a few random bright cells (the reference's sparkle).         */
/*   (b) FALLING COLUMNS: binary raining down, head glows near-white. */
/* The wall is pre-rendered once per resize on an offscreen canvas;   */
/* each animation frame just paints the wall + moving columns.        */
/* ---------------------------------------------------------------- */
function BinaryRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const SIZE = 13;            // glyph size
    const GAP_X = SIZE * 3.1;   // wider column spacing for a cleaner backdrop
    const GAP_Y = SIZE * 1.8;   // row spacing of the static wall
    const TAIL = 7;             // concise falling trails
    const COL_STEP = GAP_X * 1.9; // sparser active falling columns

    // pure binary — 0s and 1s only (like the reference)
    const token = () => (Math.random() < 0.52 ? '0' : '1');

    let staticLayer = null;
    let columns = [];
    let raf = 0;
    let last = 0;

    const buildStatic = () => {
      staticLayer = document.createElement('canvas');
      staticLayer.width = canvas.width;
      staticLayer.height = canvas.height;
      const s = staticLayer.getContext('2d');
      s.scale(canvas.width / canvas.offsetWidth, canvas.height / canvas.offsetHeight);
      s.font = `${SIZE}px monospace`;
      for (let x = 4; x < canvas.offsetWidth; x += GAP_X) {
        for (let y = SIZE; y < canvas.offsetHeight; y += GAP_Y) {
          const hot = Math.random() < 0.035;
          s.fillStyle = `rgba(219, 152, 74, ${hot ? 0.22 : 0.04 + Math.random() * 0.06})`;
          s.fillText(token(), x, y);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStatic();
      const count = Math.ceil(canvas.offsetWidth / COL_STEP);
      columns = Array.from({ length: count }, (_, i) => ({
        x: i * COL_STEP + 4,
        y: Math.random() * canvas.offsetHeight - canvas.offsetHeight * 0.3,
        speed: 1.5 + Math.random() * 1.8,
      }));
    };

    const draw = (time) => {
      raf = requestAnimationFrame(draw);
      if (time - last < 65) return; // ~15fps for a calmer, less distracting motion
      last = time;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(staticLayer, 0, 0, w, h); // the wall
      ctx.font = `${SIZE}px monospace`;
      columns.forEach((col) => {
        for (let k = 0; k < TAIL; k++) {
          const y = col.y - k * GAP_Y;
          if (y < 0 || y > h + SIZE) continue;
          ctx.fillStyle = k === 0
            ? 'rgba(253, 230, 138, 0.65)' // soft glowing head
            : `rgba(219, 152, 74, ${(1 - k / TAIL) * 0.25})`;
          ctx.fillText(token(), col.x, y);
        }
        col.y += col.speed;
        if (col.y - TAIL * GAP_Y > h) {
          col.y = -24 - Math.random() * (h * 0.45);
          col.speed = 1.5 + Math.random() * 1.8;
        }
      });
    };

    resize();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ctx.drawImage(staticLayer, 0, 0, canvas.offsetWidth, canvas.offsetHeight);
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

/* ---------------------------------------------------------------- */
/* 2 — Golden waves: the VALLEY + EYE + SPLIT-FLOW composition from   */
/* the exact wave reference.                                          */
/*                                                                   */
/*   Six thin silky strands + fat blurred glow strokes + four bloom  */
/*   glows, drawn to mirror the reference:                           */
/*     - strands ENTER at the upper left (behind "Hello, I'm") and   */
/*       swoop DOWN into a deep valley that runs under the text      */
/*       block;                                                      */
/*     - four of them CONVERGE into a bright glowing "eye" just left */
/*       of the portrait at waist height (the reference's brightest  */
/*       knot of light);                                             */
/*     - past the portrait the flow SPLITS: one strand DIVES to the  */
/*       bottom-right corner, the main ones RISE behind the shoulder */
/*       toward the upper right, and a faint high strand floats      */
/*       across the top-right;                                       */
/*     - a soft bloom sits at the left edge entrance too.            */
/*                                                                   */
/*   Layers (bottom -> top):                                         */
/*     1. blurred GLOW strokes (fat, feGaussianBlur) — the silky     */
/*        sheets under the lines                                     */
/*     2. BLOOM ellipses (heavier blur) — the bright knots at the    */
/*        eye, the corner, the upper right and the left entrance     */
/*     3. SHARP strokes (thin, non-scaling) — the crisp light lines  */
/*     A shared horizontal gradient fades every strand in/out at     */
/*     the left and right edges, peaking exactly at the eye.         */
/*                                                                   */
/*   Coordinates live in a 1440 x 900 viewBox that stretches to the  */
/*   hero (preserveAspectRatio="none"), so the composition keeps its */
/*   place on desktop, tablet and mobile. All strokes use            */
/*   vector-effect="non-scaling-stroke", so they stay thin and sharp */
/*   at every screen size.                                           */
/* ---------------------------------------------------------------- */
function GoldWaves() {
  const prefersReduced = useReducedMotion();

  const drift = {
    animate: prefersReduced ? {} : { x: [0, 14, 0, -10, 0], y: [0, -4, 0, 4, 0] },
    transition: prefersReduced ? {} : { duration: 28, repeat: Infinity, ease: 'easeInOut' },
  };

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        {/* Dark bronze -> warm amber -> bright golden focal eye -> silky amber fade */}
        <linearGradient id="waveFlow" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8c5319" stopOpacity="0.12" />
          <stop offset="0.1" stopColor="#b8762c" stopOpacity="0.42" />
          <stop offset="0.28" stopColor="#e29d47" stopOpacity="0.58" />
          <stop offset="0.45" stopColor="#fcd34d" stopOpacity="0.98" />
          <stop offset="0.68" stopColor="#f5b358" stopOpacity="0.78" />
          <stop offset="0.88" stopColor="#d98c36" stopOpacity="0.68" />
          <stop offset="1" stopColor="#a0601e" stopOpacity="0.35" />
        </linearGradient>

        {/* Secondary subtle ribbon gradient for the deep left-bottom valley sweep */}
        <linearGradient id="waveValley" x1="0" y1="900" x2="1440" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7c4714" stopOpacity="0.08" />
          <stop offset="0.22" stopColor="#c47f2f" stopOpacity="0.48" />
          <stop offset="0.46" stopColor="#fde68a" stopOpacity="0.95" />
          <stop offset="0.74" stopColor="#e59a42" stopOpacity="0.72" />
          <stop offset="1" stopColor="#c27829" stopOpacity="0.45" />
        </linearGradient>

        <filter id="waveSilk" x="-10%" y="-120%" width="120%" height="340%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="waveGlow" x="-6%" y="-120%" width="112%" height="340%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="waveBloom" x="-90%" y="-90%" width="280%" height="280%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      <motion.g {...drift}>
        {/* ---- 1. Broad translucent silk veil along the main sweep ---- */}
        <g filter="url(#waveSilk)" opacity="0.42">
          <path
            d="M -60 405 C 120 430, 260 805, 440 725 C 535 682, 595 585, 650 545 C 865 505, 1140 435, 1500 290"
            stroke="url(#waveValley)"
            strokeWidth="36"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M -60 335 C 95 405, 355 565, 650 545 C 910 565, 1190 675, 1500 795"
            stroke="url(#waveFlow)"
            strokeWidth="26"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* ---- 2. Medium silky aura hugging the crisp lines ---- */}
        <g filter="url(#waveGlow)" opacity="0.6">
          <path
            d="M -60 405 C 120 430, 260 805, 440 725 C 535 682, 595 585, 650 545 C 865 505, 1140 435, 1500 290"
            stroke="url(#waveValley)"
            strokeWidth="9"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M -60 335 C 95 405, 355 565, 650 545 C 910 545, 1190 480, 1500 375"
            stroke="url(#waveFlow)"
            strokeWidth="7"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M -60 465 C 155 415, 395 620, 650 565 C 920 595, 1200 685, 1500 815"
            stroke="url(#waveFlow)"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* ---- 3. Luminous focal blooms (left entrance flare, central eye, upper-right sweep) ---- */}
        <ellipse cx="95" cy="405" rx="75" ry="45" fill="#e59a42" opacity="0.24" filter="url(#waveBloom)" />
        <ellipse cx="650" cy="548" rx="95" ry="52" fill="#fbbf24" opacity="0.48" filter="url(#waveBloom)" />
        <ellipse cx="1360" cy="330" rx="110" ry="60" fill="#e59a42" opacity="0.24" filter="url(#waveBloom)" />

        {/* ---- 4. Crisp silky core strands matching the reference X-flow ---- */}
        {/* Main sweeping valley-to-rise strand: dips under CTA, rises through the bright eye, climbs behind shoulder */}
        <path
          d="M -60 405 C 120 430, 260 805, 440 725 C 535 682, 595 585, 650 545 C 865 505, 1140 435, 1500 290"
          stroke="url(#waveValley)"
          strokeWidth="1.9"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Crossing upper-left strand: enters mid-left, curves through the eye, sweeps smoothly up-right */}
        <path
          d="M -60 335 C 95 405, 355 565, 650 545 C 910 545, 1190 480, 1500 375"
          stroke="url(#waveFlow)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.92"
          vectorEffect="non-scaling-stroke"
        />

        {/* Lower split strand: crosses left flare, passes beneath the eye, dives gently toward bottom-right */}
        <path
          d="M -60 465 C 155 415, 395 620, 650 565 C 920 595, 1200 685, 1500 815"
          stroke="url(#waveFlow)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.72"
          vectorEffect="non-scaling-stroke"
        />

        {/* Delicate companion sheen above the right sweep */}
        <path
          d="M -60 375 C 130 480, 340 725, 650 545 C 890 465, 1170 390, 1500 245"
          stroke="url(#waveValley)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.42"
          vectorEffect="non-scaling-stroke"
        />
      </motion.g>
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* 3 — Golden energy trail cursor (Hero-scoped, desktop fine-pointer */
/* only). Renders a small glowing golden dot that smoothly eases    */
/* toward the pointer plus subtle warm amber/gold particles that    */
/* trail behind and fade away. Automatically disabled on touch/     */
/* mobile devices and reduced-motion preferences, and idles at 0%   */
/* CPU when the pointer leaves or particles finish fading.          */
/* ---------------------------------------------------------------- */
const TRAIL_COLORS = [
  '253, 230, 138', // pale gold (#fde68a)
  '251, 191, 36',  // warm amber (#fbbf24)
  '226, 157, 71',  // wave gold (#e29d47)
  '217, 140, 54',  // rich bronze-amber (#d98c36)
];

function GoldenCursorTrail({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const containerEl = containerRef.current;
    const canvas = canvasRef.current;
    if (!containerEl || !canvas) return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointerQuery.matches || motionQuery.matches) return;

    const ctx = canvas.getContext('2d');
    const particles = [];
    const MAX_PARTICLES = 40;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let active = false;
    let dotOpacity = 0;
    let raf = 0;
    let lastTime = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = containerEl.clientWidth;
      height = containerEl.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnParticle = (x, y, vx, vy) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: vx * 0.14 + (Math.random() - 0.5) * 24,
        vy: vy * 0.14 + (Math.random() - 0.5) * 24 - 8,
        radius: 1.2 + Math.random() * 1.4,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.28,
        color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
      });
    };

    const tick = (now) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      // Frame-rate-independent smoothing for dot + opacity
      const follow = 1 - Math.exp(-18 * dt);
      dotX += (targetX - dotX) * follow;
      dotY += (targetY - dotY) * follow;
      dotOpacity += ((active ? 1 : 0) - dotOpacity) * (1 - Math.exp(-10 * dt));

      ctx.clearRect(0, 0, width, height);

      // Update & paint trailing particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * (1 - progress) * 0.55;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const r = p.radius * (1 - progress * 0.35);
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.2);
        halo.addColorStop(0, `rgba(${p.color}, ${alpha})`);
        halo.addColorStop(0.5, `rgba(${p.color}, ${alpha * 0.35})`);
        halo.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Paint subtle glowing golden cursor dot
      if (dotOpacity > 0.01) {
        const aura = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, 16);
        aura.addColorStop(0, `rgba(254, 243, 199, ${0.8 * dotOpacity})`);
        aura.addColorStop(0.32, `rgba(251, 191, 36, ${0.36 * dotOpacity})`);
        aura.addColorStop(1, 'rgba(217, 140, 54, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 249, 230, ${0.9 * dotOpacity})`;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (active || dotOpacity > 0.01 || particles.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        lastTime = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = containerEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (!active) {
        active = true;
        dotX = x;
        dotY = y;
        lastSpawnX = x;
        lastSpawnY = y;
      }

      const dx = x - targetX;
      const dy = y - targetY;
      targetX = x;
      targetY = y;

      const dist = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (dist > 7) {
        spawnParticle(x, y, dx * 6, dy * 6);
        if (dist > 22) spawnParticle((x + lastSpawnX) * 0.5, (y + lastSpawnY) * 0.5, dx * 4, dy * 4);
        lastSpawnX = x;
        lastSpawnY = y;
      }

      startLoop();
    };

    const handlePointerLeave = () => {
      active = false;
      startLoop();
    };

    resize();
    containerEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    containerEl.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      containerEl.removeEventListener('pointermove', handlePointerMove);
      containerEl.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
    />
  );
}

/* ---------------------------------------------------------------- */
/* 4 — Terminal-style typewriter for the designation. Types the text */
/* out character by character (matching the binary/waves theme),     */
/* holds the finished line, then RESTARTS the whole cycle every 15s. */
/* No caret/cursor. With prefers-reduced-motion the full text just   */
/* stays on screen.                                                  */
/* ---------------------------------------------------------------- */
function useTypewriter(text, { speed = 70, startDelay = 1100, cycleMs = 15000 } = {}) {
  const prefersReduced = useReducedMotion();
  const [typed, setTyped] = useState(prefersReduced ? text : '');

  useEffect(() => {
    if (prefersReduced) {
      setTyped(text);
      return;
    }
    let i = 0;
    let typer = 0;
    let restart = 0;

    // one cycle: clear -> type the full text -> hold -> run again
    const startCycle = () => {
      i = 0;
      setTyped('');
      typer = window.setInterval(() => {
        i += 1;
        setTyped(text.slice(0, i));
        if (i >= text.length) {
          window.clearInterval(typer);
          // hold the finished line for cycleMs, then type it again
          restart = window.setTimeout(startCycle, cycleMs);
        }
      }, speed);
    };

    const kickoff = window.setTimeout(startCycle, startDelay);
    return () => {
      window.clearTimeout(kickoff);
      window.clearInterval(typer);
      window.clearTimeout(restart);
    };
  }, [text, speed, startDelay, cycleMs, prefersReduced]);

  return typed;
}

/* Entrance animation: children slide up one after another. */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isPortraitHovered, setIsPortraitHovered] = useState(false);

  // Smooth spring-tracked cursor coordinates for the portrait spotlight
  const rawSpotX = useMotionValue(160);
  const rawSpotY = useMotionValue(180);
  const spotX = useSpring(rawSpotX, { stiffness: 220, damping: 28, mass: 0.5 });
  const spotY = useSpring(rawSpotY, { stiffness: 220, damping: 28, mass: 0.5 });

  const portraitBackdropSpotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(253, 230, 138, 0.24), rgba(217, 140, 54, 0.12) 48%, transparent 76%)`;
  const portraitSurfaceSpotlight = useMotionTemplate`radial-gradient(220px circle at ${spotX}px ${spotY}px, rgba(255, 245, 214, 0.34), rgba(251, 191, 36, 0.12) 45%, transparent 74%)`;

  const handlePortraitPointerEnter = (e) => {
    if (e.pointerType === 'touch') return;
    if (portraitRef.current) {
      const rect = portraitRef.current.getBoundingClientRect();
      rawSpotX.set(e.clientX - rect.left);
      rawSpotY.set(e.clientY - rect.top);
    }
    setIsPortraitHovered(true);
  };

  const handlePortraitPointerMove = (e) => {
    if (e.pointerType === 'touch' || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    rawSpotX.set(e.clientX - rect.left);
    rawSpotY.set(e.clientY - rect.top);
  };

  const handlePortraitPointerLeave = () => {
    setIsPortraitHovered(false);
  };

  // "DIVYA SANMUGAVEL" -> line 1: "DIVYA" (white), line 2: "SANMUGAVEL" (gold gradient)
  const [firstName, ...restName] = personal.name.split(' ');
  const secondLine = restName.join(' ');
  // designation types itself out after the entrance animation
  const typedRole = useTypewriter(personal.role);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden bg-[#0a0602]"
    >
      {/* backdrop: rain + waves + desktop golden cursor trail */}
      <BinaryRain />
      <GoldWaves />
      <GoldenCursorTrail containerRef={heroRef} />

      {/* the ambient warm glow — makes it feel like a lit bronze room */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_62%_38%,rgba(146,90,28,0.30),transparent_72%)]"
      />

      {/* vignette — darkens the outer edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.6)_100%)]"
      />

      {/* Responsive rhythm: on stacked views (below lg) the column gap
          and vertical margins tighten and the photo height is capped
          with vh so text + portrait fit the viewport together — no
          giant empty stretches and no cut-off photo. At lg+ the classic
          two-column stage layout takes over. */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-4 pb-4 pt-6 sm:gap-8 sm:px-6 sm:pb-6 sm:pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4 lg:pb-0">
        {/* ============ LEFT: content ============ */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400/80" aria-hidden="true" />
            <p className="text-lg text-slate-200">Hello, I&apos;m</p>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400/80" aria-hidden="true" />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="block text-white">{firstName}</span>
            {secondLine && (
              <span className="block bg-gradient-to-r from-white via-amber-100 to-amber-500 bg-clip-text text-transparent">
                {secondLine}
              </span>
            )}
          </motion.h1>

          {/* designation — terminal-style typewriter that loops every
              15s (type -> hold -> retype), no cursor. The invisible
              sizer reserves the final line so the tagline below never
              jumps while it types. */}
          <motion.p
            variants={item}
            aria-label={personal.role}
            className="relative mt-4 text-lg font-light tracking-[0.35em] text-slate-200 sm:mt-5 sm:text-2xl"
          >
            <span className="invisible" aria-hidden="true">
              {personal.role}
            </span>
            <span className="absolute left-0 top-0" aria-hidden="true">
              {typedRole}
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:mt-5 sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-6 sm:mt-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:shadow-amber-400/40 hover:brightness-110 sm:text-base"
            >
              View My Work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-6 flex items-center sm:mt-8 lg:mt-10">
            {socialLinks.map(({ id, label, url, icon: Icon }, i) => (
              <Fragment key={id}>
                {i > 0 && <span className="mx-3 h-5 w-px bg-slate-600" aria-hidden="true" />}
                <a
                  href={url}
                  {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                  aria-label={label}
                  title={label}
                  className="rounded-lg p-2 text-slate-300 transition hover:-translate-y-0.5 hover:text-amber-400"
                >
                  <Icon size={20} />
                </a>
              </Fragment>
            ))}
          </motion.div>
        </motion.div>

        {/* ============ RIGHT: photo with stage floodlight ============ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          className="relative mx-auto flex w-full max-w-md items-end justify-center sm:max-w-sm lg:max-w-none lg:self-stretch"
        >
          {/* STAGE LIGHT — conic SPOTLIGHT + FLOODLIGHT, like the
              reference: a fixture just above the head throws two wedge
              beams that widen as they fall and exactly COVER the body.
              The apex sits only ~12% of the photo height above the head
              (an earlier version hung it 28% up, which read as a
              detached plume); the lamp overlaps the top of the head so
              the light always TOUCHES the person. Every layer lives
              INSIDE a wrapper that shrink-wraps the <img> and is sized
              in % of it, so the beams are anchored to the portrait and
              can never separate from it on any viewport. Stack:
                1. wall wash — broad ambient ellipse on the backdrop
                2. floodlight cone — wide soft conic wedge (~60 deg)
                3. spotlight cone — bright conic wedge (~44 deg)
                4. lamp mouth — bright source overlapping the head top
                5. torso ambience + floor pool */}
          <div
            ref={portraitRef}
            onPointerEnter={handlePortraitPointerEnter}
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            className="relative flex items-end justify-center"
          >
            {/* broad ambient wash behind the portrait — wide enough to avoid any box clipping */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[2%] h-[92%] w-[165%] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_50%_48%_at_50%_38%,rgba(194,130,52,0.34),rgba(146,90,28,0.16)_52%,transparent_76%)] blur-2xl sm:w-[180%]"
            />
            {/* FLOODLIGHT CONE — mathematically symmetrical 68° wedge centered on 180deg (146 + 34 = 180) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -top-[8%] h-[112%] w-[180%] max-w-none -translate-x-1/2 bg-[conic-gradient(from_146deg_at_50%_0%,transparent_0deg,rgba(217,140,46,0.14)_16deg,rgba(253,230,138,0.34)_34deg,rgba(217,140,46,0.14)_52deg,transparent_68deg)] blur-xl [mask-image:radial-gradient(ellipse_48%_72%_at_50%_42%,black_25%,rgba(0,0,0,0.58)_58%,transparent_90%)] sm:w-[195%]"
            />
            {/* SPOTLIGHT CORE CONE — mathematically symmetrical 44° inner beam centered on 180deg (158 + 22 = 180) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -top-[6%] h-[108%] w-[155%] max-w-none -translate-x-1/2 bg-[conic-gradient(from_158deg_at_50%_0%,transparent_0deg,rgba(253,230,138,0.22)_10deg,rgba(255,248,225,0.44)_22deg,rgba(253,230,138,0.22)_34deg,transparent_44deg)] blur-lg [mask-image:radial-gradient(ellipse_46%_70%_at_50%_38%,black_22%,rgba(0,0,0,0.55)_56%,transparent_88%)] sm:w-[170%]"
            />
            {/* centered warm studio halo behind the head & shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[4%] h-[46%] w-[125%] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,246,216,0.42),rgba(235,175,92,0.18)_54%,transparent)] blur-2xl sm:w-[135%]"
            />
            {/* interactive cursor-following warm backdrop glow behind portrait */}
            <motion.div
              aria-hidden="true"
              style={{ background: portraitBackdropSpotlight }}
              className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-500 ease-out ${
                isPortraitHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* even torso & lower fade fill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[2%] left-1/2 h-[44%] w-[140%] max-w-none -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl"
            />

            {/* PHOTO — original color, bottom-anchored with smooth hover brightness,
                subtle 1.02 scale, and cursor-following golden spotlight. */}
            <img
              src={personal.photo}
              alt={personal.name}
              className={`relative z-10 h-[310px] w-auto max-w-full transition-[transform,filter] duration-500 ease-out sm:h-[min(44vh,420px)] md:h-[min(48vh,460px)] lg:h-[85vh] [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)] ${
                isPortraitHovered
                  ? `${prefersReduced ? '' : 'scale-[1.02]'} brightness-[1.08]`
                  : 'scale-100 brightness-100'
              }`}
            />

            {/* interactive cursor-following soft-light spotlight over portrait */}
            <motion.div
              aria-hidden="true"
              style={{ background: portraitSurfaceSpotlight }}
              className={`pointer-events-none absolute inset-0 z-20 mix-blend-soft-light transition-opacity duration-500 ease-out [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)] ${
                isPortraitHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}