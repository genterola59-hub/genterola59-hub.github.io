import { useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

export const EASE = [0.22, 0.8, 0.2, 1] as const;

/** Card whose border and inner spotlight follow the pointer (no re-renders: CSS vars only). */
export function GlowCard({ className = "", faceClass = "", children }: { className?: string; faceClass?: string; children: ReactNode }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onPointerMove={onMove} className={`glow ${className}`}>
      <div className={`glow-face ${faceClass}`}>{children}</div>
    </div>
  );
}

/** Fades and lifts its child in once it scrolls into view. */
export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent-ink ${className}`}>
      <span className="h-px w-8 bg-accent-ink/60" aria-hidden="true" />
      {children}
    </div>
  );
}

export function SectionHead({ kicker, title, lead, children }: { kicker: string; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <Kicker>{kicker}</Kicker>
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">{title}</h2>
        {lead && <p className="mt-4 max-w-[60ch] text-lg text-mute">{lead}</p>}
      </div>
      {children}
    </Reveal>
  );
}

/** Number that counts up the first time it scrolls into view. */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${prefix}${value.toLocaleString("en-US")}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v).toLocaleString("en-US")}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-mute">{children}</span>;
}

export function ButtonLink({ href, children, primary = false, external = false }: { href: string; children: ReactNode; primary?: boolean; external?: boolean }) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={
        primary
          ? "group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-bg shadow-[0_10px_30px_-10px_rgb(var(--glow-rgb)/0.6)]"
          : "inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-6 text-[15px] font-medium text-ink backdrop-blur"
      }
    >
      {children}
    </motion.a>
  );
}
