import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { GlowCard, Kicker, Reveal } from "./ui";

const W = 500, H = 400, CYCLE = 8000;

const NODES = [
  { x: 20, y: 12, t: "Facebook lead form", s: "Trigger", log: "New lead received from Facebook lead form", kind: "trigger" },
  { x: 64, y: 12, t: "Assign to user", s: "Round robin", log: "Assigned to next agent in rotation" },
  { x: 86, y: 40, t: "Add tag", s: "new lead, auto", log: "Tags added: new lead, auto" },
  { x: 56, y: 47, t: "Call connect", s: "Instant call", log: "Call connect started with the agent" },
  { x: 20, y: 47, t: "Notifications", s: "In-app + email", log: "In-app and email alerts sent" },
  { x: 22, y: 82, t: "Create opportunity", s: "Insurance pipeline", log: "Opportunity created in Insurance pipeline" },
  { x: 66, y: 82, t: "Add to workflow", s: "Follow-up sequence", log: "Enrolled in multi-step follow-up", kind: "end" },
];

const pt = (i: number) => [(NODES[i].x / 100) * W, (NODES[i].y / 100) * H] as const;
const SEGMENTS = NODES.slice(1).map((_, i) => {
  const [x1, y1] = pt(i), [x2, y2] = pt(i + 1);
  const my = (y1 + y2) / 2;
  return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
});
const ROUTE = SEGMENTS.map((d, i) => (i === 0 ? d : d.replace(/^M/, "L"))).join(" ");

export default function Workflow() {
  return (
    <section id="workflow" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <Kicker>How my GHL workflows run</Kicker>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            A Facebook lead, <span className="em text-accent-ink">handled in seconds.</span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg text-mute">
            This is the Auto Insurance Round Robin I built for Valley Insurance Professionals, redrawn live. Every new Facebook lead is assigned, tagged, called and
            turned into an opportunity before anyone touches it.
          </p>
          <ul className="mt-8 grid gap-3">
            {["Round-robin assignment to the sales team", "Instant call connect plus in-app and email alerts", "Opportunity created and follow-up workflow started"].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ok/15 text-ok">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <LiveFlow />
        </Reveal>
      </div>
    </section>
  );
}

function LiveFlow() {
  const box = useRef<HTMLDivElement>(null);
  const route = useRef<SVGPathElement>(null);
  const inView = useInView(box, { margin: "100px" });
  const reduce = useReducedMotion();
  const cx = useMotionValue(pt(0)[0]);
  const cy = useMotionValue(pt(0)[1]);
  const [step, setStep] = useState(reduce ? NODES.length - 1 : 0);
  const [cycle, setCycle] = useState(0);
  const start = useRef<number | null>(null);
  const stepRef = useRef(step);
  const cycleRef = useRef(0);
  const segRefs = useRef<(SVGPathElement | null)[]>([]);
  const lengths = useMemo(() => ({ total: 0, stops: [] as number[] }), []);

  useAnimationFrame((time) => {
    if (reduce || !inView || !route.current) return;
    const path = route.current;
    if (!lengths.total) {
      // distance along the route at which the pulse reaches each node, measured on the drawn wires
      let acc = 0;
      const stops = [0];
      for (const seg of segRefs.current) {
        if (!seg) return;
        acc += seg.getTotalLength();
        stops.push(acc);
      }
      lengths.stops = stops;
      lengths.total = path.getTotalLength();
    }
    if (start.current === null) start.current = time;
    const elapsed = time - start.current;
    const f = (elapsed % CYCLE) / CYCLE;
    const run = Math.min(f / 0.85, 1); // last 15% of the cycle rests on the final node
    const p = path.getPointAtLength(run * lengths.total);
    cx.set(p.x);
    cy.set(p.y);
    let s = 0;
    lengths.stops.forEach((d, i) => { if (run * lengths.total >= d - 2) s = i; });
    if (s !== stepRef.current) { stepRef.current = s; setStep(s); }
    const c = Math.floor(elapsed / CYCLE);
    if (c !== cycleRef.current) { cycleRef.current = c; setCycle(c); }
  });

  const logs = NODES.slice(0, step + 1);

  return (
    <div ref={box} className="grid gap-4">
      <GlowCard>
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5 text-sm">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="ml-2 font-medium">Auto Insurance Round Robin</span>
          <span className="ml-auto flex items-center gap-2 font-mono text-xs text-ok">
            <span className="blink h-2 w-2 rounded-full bg-ok" aria-hidden="true" /> Published
          </span>
        </div>

        <div
          className="relative m-3 aspect-[5/4] rounded-2xl"
          style={{ backgroundImage: "radial-gradient(var(--line-strong) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
          role="img"
          aria-label="Animated diagram: Facebook lead form, assign to user, add tag, call connect, notifications, create opportunity, add to follow-up workflow"
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            {SEGMENTS.map((d, i) => (
              <path key={i} ref={(el) => { segRefs.current[i] = el; }} d={d} fill="none" strokeWidth={2} className={i < step ? "wire" : ""} stroke={i < step ? "var(--accent)" : "var(--line-strong)"} style={{ transition: "stroke .3s" }} />
            ))}
            <path ref={route} d={ROUTE} fill="none" stroke="none" />
            {!reduce && (
              <>
                <motion.circle cx={cx} cy={cy} r={16} fill="var(--accent)" opacity={0.2} />
                <motion.circle cx={cx} cy={cy} r={6} fill="var(--accent)" />
              </>
            )}
          </svg>
          {NODES.map((n, i) => {
            const hot = i === step && !reduce;
            const done = i <= step;
            return (
              <motion.div
                key={n.t}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 + i * 0.08 }}
                className="absolute"
                style={{ left: `${n.x}%`, top: `${n.y}%`, x: "-50%", y: "-50%" }}
              >
                <div
                  className={`rounded-xl border px-3 py-2 text-xs whitespace-nowrap shadow-lg transition-all duration-300 sm:text-[13px] ${
                    hot ? "scale-105 border-accent bg-accent-soft shadow-[0_0_0_4px_var(--accent-soft)]" : done ? "border-line-strong bg-surface" : "border-line bg-surface-2"
                  }`}
                >
                  <b className="block font-medium">{n.t}</b>
                  <span className="text-[11px] text-faint">{n.s}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlowCard>

      <GlowCard>
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs text-faint">
          <span>execution log</span>
          <span>run #{String(1042 + cycle).padStart(5, "0")}</span>
        </div>
        <ol className="flex h-[196px] flex-col justify-end gap-1.5 overflow-hidden p-4 font-mono text-[12.5px]" aria-live="off">
          <AnimatePresence initial={false}>
            {logs.map((n, i) => (
              <motion.li
                key={`${cycle}-${i}`}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-3"
              >
                <span className="text-faint tabular-nums">00:0{i}.{(i * 37) % 10}s</span>
                <span className={n.kind === "end" ? "text-ok" : "text-accent-ink"}>{n.kind === "end" ? "✓" : "›"}</span>
                <span className="min-w-0 text-mute">{n.log}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </GlowCard>
    </div>
  );
}
