import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, MailCheck, Star } from "lucide-react";
import { m, STATS } from "../data";
import { ButtonLink, Counter, EASE } from "./ui";
import ghlLogo from "../assets/logos/gohighlevel.png";
import n8nLogo from "../assets/logos/n8n.svg";
import claudeLogo from "../assets/logos/claude.svg";
import higgsLogo from "../assets/logos/higgsfield.png";
import elevenLogo from "../assets/logos/elevenlabs.png";
import groqLogo from "../assets/logos/groq.svg";
import canvaLogo from "../assets/logos/canva.svg";

const HEADLINE = ["I", "build", "the", "funnels,", "workflows", "and", "content", "that", "keep", "your", "business"];

const FLOATS = [
  { icon: Check, tone: "bg-accent", title: "Workflow published", sub: "VIP Lapsed Policyholder Win-Back", pos: "left-[-6%] top-[12%] max-sm:left-2", delay: 0.9 },
  { icon: MailCheck, tone: "bg-ok", title: "10,316 emails delivered", sub: "0 spam complaints", pos: "right-[-6%] top-[46%] max-sm:right-2", delay: 1.1 },
  { icon: Star, tone: "bg-warn", title: "“Looks amazing”", sub: "Efrain Valdez, eBay store owner", pos: "left-[6%] bottom-[-5%]", delay: 1.3 },
];

/** Major tools that orbit the portrait, shown as their official logos.
 *  `bg` is the tile behind the logo; `fill` means the logo image is already a full square app icon. */
const TOOLS = [
  { name: "GoHighLevel", logo: ghlLogo, bg: "#0B1A33", fill: true, pos: "right-[-5%] top-[-3%]", delay: 1.45, dur: 6 },
  { name: "n8n", logo: n8nLogo, bg: "#FFFFFF", size: "h-8 w-8", pos: "right-[-11%] top-[25%]", delay: 1.55, dur: 5.2 },
  { name: "Claude", logo: claudeLogo, bg: "#F0EEE6", size: "h-7 w-7", pos: "right-[-9%] bottom-[24%]", delay: 1.65, dur: 6.4 },
  { name: "Higgsfield", logo: higgsLogo, bg: "#D4FF00", fill: true, pos: "right-[8%] bottom-[-4%]", delay: 1.75, dur: 5.6 },
  { name: "ElevenLabs", logo: elevenLogo, bg: "#FFFFFF", fill: true, pos: "left-[-12%] top-[36%]", delay: 1.85, dur: 5.8 },
  { name: "Groq", logo: groqLogo, bg: "#F43E01", fill: true, pos: "left-[16%] top-[-4%]", delay: 1.95, dur: 6.2 },
  { name: "Canva", logo: canvaLogo, bg: "#FFFFFF", size: "h-10 w-10", pos: "left-[-9%] bottom-[20%]", delay: 2.05, dur: 5.4 },
];

function ToolChip({ name, logo, bg, fill, size = "h-6 w-6" }: { name: string; logo: string; bg: string; fill?: boolean; size?: string }) {
  return (
    <span
      title={name}
      className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl border border-line shadow-[var(--shadow)] ring-1 ring-white/10"
      style={{ background: bg }}
    >
      <img src={logo} alt={name} width={48} height={48} className={fill ? "h-full w-full object-cover" : `${size} object-contain`} />
    </span>
  );
}

/** Words that roll through the end of the headline: "...keep your business ___." */
const ROTATING = ["moving.", "organized.", "growing.", "scaling.", "running."];

function RotatingWord() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <>
      <span className="sr-only">{ROTATING[0]}</span>
      {/* Every word sits invisibly in the same cell so the slot is always as wide as the longest one (no layout jump). */}
      <span aria-hidden="true" className="relative -my-[0.15em] inline-grid overflow-hidden py-[0.15em] pr-[0.08em] align-bottom">
        {ROTATING.map((w) => (
          <span key={w} className="invisible col-start-1 row-start-1">{w}</span>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={ROTATING[i]}
            className="col-start-1 row-start-1"
            initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-110%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {ROTATING[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow-rgb) / 0.35), transparent)" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 py-1.5 pr-4 pl-2 font-mono text-xs text-mute backdrop-blur"
          >
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent-ink">GHL</span>
            Specialist · Digital Marketing · Executive Assistant
          </motion.div>

          <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
            {HEADLINE.map((w, i) => (
              <motion.span
                key={i}
                className="inline-block pr-[0.22em]"
                initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.045 }}
              >
                {w}
              </motion.span>
            ))}
            <motion.span
              className="em inline-block text-accent-ink"
              initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 + HEADLINE.length * 0.045 }}
            >
              <RotatingWord />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
            className="mt-7 max-w-[56ch] text-lg text-mute"
          >
            I'm Isagani, an IT graduate from the Philippines. I set up GoHighLevel funnels, websites and automations, run social media and email marketing, and
            handle the admin that eats your week, so you can focus on clients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <ButtonLink href="#projects" primary>
              See my work <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contact">Let's talk</ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          <div className="overflow-hidden rounded-[32px] border border-line bg-surface-2 shadow-[var(--shadow)]">
            <motion.img
              src={m("portrait")}
              alt="Isagani Genterola"
              width={960}
              height={1192}
              style={{ y: imgY, scale: imgScale }}
              className="aspect-[4/5] w-full object-cover object-[50%_25%]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-t from-bg/50 via-transparent to-transparent" aria-hidden="true" />
          </div>

          {FLOATS.map(({ icon: Icon, tone, title, sub, pos, delay }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
              className={`absolute ${pos}`}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface/90 px-3.5 py-2.5 shadow-[var(--shadow)] backdrop-blur-xl"
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white ${tone}`}>
                  <Icon size={16} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="leading-tight whitespace-nowrap">
                  <b className="block text-sm font-semibold">{title}</b>
                  <span className="text-xs text-mute">{sub}</span>
                </span>
              </motion.div>
            </motion.div>
          ))}

          {/* Major tools floating around the photo (tablet and up) */}
          <ul aria-label="Main tools I use" className="contents">
            {TOOLS.map(({ name, logo, bg, fill, size, pos, delay, dur }, i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay }}
                className={`absolute hidden sm:block ${pos}`}
              >
                <motion.div
                  animate={{ y: [0, i % 2 ? 7 : -7, 0], rotate: [0, i % 2 ? 1.5 : -1.5, 0] }}
                  transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.08 }}
                >
                  <ToolChip name={name} logo={logo} bg={bg} fill={fill} size={size} />
                </motion.div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Phones: the same tools as a tidy row under the photo */}
      <motion.ul
        aria-label="Main tools I use"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 1.4 }}
        className="mx-auto mt-14 flex max-w-md flex-wrap justify-center gap-2 sm:hidden"
      >
        {TOOLS.map(({ name, logo, bg, fill, size }) => (
          <li key={name}>
            <ToolChip name={name} logo={logo} bg={bg} fill={fill} size={size} />
          </li>
        ))}
      </motion.ul>

      <motion.dl
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
        className="mx-auto mt-24 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4"
      >
        {STATS.map((s) => (
          <div key={s.label} className="bg-bg/90 p-6 backdrop-blur sm:p-8">
            <dt className="sr-only">{s.label}</dt>
            <dd className="m-0">
              <div className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm leading-snug text-mute" aria-hidden="true">{s.label}</p>
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
