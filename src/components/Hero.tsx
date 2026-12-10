import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, MailCheck, Star } from "lucide-react";
import { m, STATS } from "../data";
import { ButtonLink, Counter, EASE } from "./ui";

const HEADLINE = ["I", "build", "the", "funnels,", "workflows", "and", "content", "that", "keep", "your", "business"];

const FLOATS = [
  { icon: Check, tone: "bg-accent", title: "Workflow published", sub: "VIP Lapsed Policyholder Win-Back", pos: "left-[-6%] top-[12%] max-sm:left-2", delay: 0.9 },
  { icon: MailCheck, tone: "bg-ok", title: "10,316 emails delivered", sub: "0 spam complaints", pos: "right-[-6%] top-[46%] max-sm:right-2", delay: 1.1 },
  { icon: Star, tone: "bg-warn", title: "“Looks amazing”", sub: "Efrain Valdez, eBay store owner", pos: "left-[6%] bottom-[-5%]", delay: 1.3 },
];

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
              moving.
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
              width={900}
              height={720}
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
        </motion.div>
      </div>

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
