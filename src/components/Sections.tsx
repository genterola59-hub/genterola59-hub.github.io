import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Briefcase, Copy, Eye, Mail, MapPin, Megaphone, MessageCircle, Palette, Quote, Workflow as WorkflowIcon } from "lucide-react";
import { BRANDS, CONTACT, JOBS, m, QUOTES, SERVICES, STACK } from "../data";
import { EASE, GlowCard, Kicker, Reveal, SectionHead } from "./ui";

export function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div aria-label="Brands I've worked with" className="marquee-wrap overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="marquee flex w-max gap-14">
        {row.map((b, i) => (
          <li key={i} aria-hidden={i >= BRANDS.length} className="flex items-center gap-4 text-lg font-medium whitespace-nowrap text-faint">
            <span className="em text-2xl text-accent-ink" aria-hidden="true">✦</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SERVICE_ICONS = [WorkflowIcon, Megaphone, Briefcase];

export function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Services" title={<>Three ways <span className="em text-accent-ink">I can help.</span></>} />
        <div className="grid gap-4 md:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[i];
            return (
              <Reveal key={s.t} delay={i * 0.08} className="h-full">
                <GlowCard className="h-full" faceClass="p-7">
                  <motion.span
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface-2 text-accent-ink"
                  >
                    <Icon size={22} aria-hidden="true" />
                  </motion.span>
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">{s.t}</h3>
                  <p className="mt-3 text-mute">{s.d}</p>
                  <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 text-[15px]">
                    {s.l.map((x) => (
                      <li key={x} className="flex items-center gap-3">
                        <span className="h-1 w-1 rounded-full bg-accent-ink" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-semibold">
            <Palette size={20} className="text-accent-ink" aria-hidden="true" /> Tools I use every day
          </h3>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map(([h, tools], i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className={`bg-bg p-6 ${i === STACK.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{h}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {tools.map((t) => (
                  <li key={t} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-sm transition-colors hover:border-accent hover:text-accent-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          <div className="hidden bg-bg lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Kicker>Experience</Kicker>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Seven years of <span className="em text-accent-ink">keeping things running.</span>
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-mute">
              From hotel admin and multimedia work to remote marketing and executive support for agencies, real estate teams and business owners.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="relative overflow-hidden rounded-3xl border border-line">
              <img src={m("about")} alt="Isagani working on a laptop" loading="lazy" width={800} height={1000} className="aspect-[5/4] w-full object-cover object-[50%_30%] lg:aspect-[4/3]" />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2">
              {[["2+ yrs", "Executive / Operations VA"], ["1+ yr", "Digital Marketing VA"], ["BSIT", "Information Technology"], ["NC II", "Networking certified"]].map(([b, s]) => (
                <div key={s} className="rounded-2xl border border-line bg-surface p-4">
                  <dt className="text-xl font-semibold text-accent-ink">{b}</dt>
                  <dd className="m-0 text-sm text-mute">{s}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ol ref={ref} className="relative grid gap-5 pl-10">
          <span className="absolute top-2 bottom-2 left-[11px] w-px bg-line" aria-hidden="true" />
          <motion.span style={{ scaleY }} className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-accent" aria-hidden="true" />
          {JOBS.map((j, i) => (
            <motion.li
              key={j.role + j.org}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative"
            >
              <span className={`absolute top-7 -left-[35px] h-[13px] w-[13px] rounded-full border-2 bg-bg ${i === 0 ? "border-accent" : "border-line-strong"}`} aria-hidden="true">
                {i === 0 && <span className="blink absolute inset-0.5 rounded-full bg-accent" />}
              </span>
              <GlowCard faceClass="p-6">
                <span className="font-mono text-xs text-accent-ink">{j.when}</span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em]">{j.role}</h3>
                <p className="text-mute">{j.org}</p>
                <ul className="mt-4 grid gap-2 text-[15px] text-mute">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Feedback() {
  return (
    <section id="feedback" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Client feedback" title={<>What clients <span className="em text-accent-ink">said.</span></>} />
        <div className="grid gap-4 md:grid-cols-2">
          {QUOTES.map((q, i) => (
            <Reveal key={q.who} delay={i * 0.1} className={`h-full ${QUOTES.length % 2 === 1 && i === QUOTES.length - 1 ? "md:col-span-2" : ""}`}>
              <GlowCard className="h-full" faceClass="flex flex-col p-8 sm:p-10">
                <Quote size={32} className="text-accent-ink" aria-hidden="true" />
                <blockquote className="mt-6 mb-10 text-2xl leading-snug font-medium tracking-[-0.02em] sm:text-[28px]">“{q.q}”</blockquote>
                <p className="mt-auto border-t border-line pt-5">
                  <b className="block">{q.who}</b>
                  <span className="text-sm text-mute">{q.role}</span>
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const NEEDS = ["GHL funnel, website or workflow", "Social media & content", "Email marketing / newsletters", "Executive / admin support", "Design (graphics, presentations)", "Something else"];

export function Contact() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const errs: typeof errors = {};
    if (!name) errs.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Please add a valid email, like you@company.com.";
    setErrors(errs);
    if (errs.name || errs.email) {
      (e.currentTarget.querySelector(errs.name ? "#f-name" : "#f-email") as HTMLElement)?.focus();
      setMsg(null);
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nNeed: ${f.get("need")}\n\n${f.get("details") || ""}`;
    try { await navigator.clipboard.writeText(body); } catch {}
    setMsg({ ok: true, text: `Brief copied. If your email app doesn't open, paste it in an email to ${CONTACT.email}.` });
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Project brief from " + name)}&body=${encodeURIComponent(body)}`;
  };

  const field = "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-base text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32">
      <div
        className="pointer-events-none absolute bottom-[-30%] left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow-rgb) / 0.35), transparent)" }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 text-center">
          <Kicker className="justify-center">Contact</Kicker>
          <h2 className="mx-auto max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
            Let's build something that <span className="em text-accent-ink">runs itself.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-lg text-mute">
            Open to full-time and part-time remote roles and projects. Tell me what you need and I'll reply within one business day.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="h-full">
            <GlowCard className="h-full" faceClass="p-3">
              <ul className="grid gap-2">
                {[
                  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
                  { icon: MessageCircle, label: "WhatsApp / Phone", value: CONTACT.phone, href: CONTACT.whatsapp, ext: true },
                  { icon: Palette, label: "Canva portfolio", value: "portfolio-isaganig.my.canva.site", href: CONTACT.canva, ext: true },
                  { icon: MapPin, label: "Location", value: CONTACT.location },
                ].map(({ icon: Icon, label, value, href, ext }) => {
                  const inner = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent-ink">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{label}</span>
                        <span className="block text-[15px] [overflow-wrap:anywhere] sm:text-base">{value}</span>
                      </span>
                      {href && <ArrowUpRight size={18} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden="true" />}
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener" : undefined} className="group flex items-center gap-4 rounded-2xl bg-surface-2 p-4 transition-colors hover:bg-line">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded-2xl bg-surface-2 p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-ok/25 bg-ok/5 p-4">
                <img src={m("avatar")} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-[50%_20%]" />
                <p className="text-sm">
                  <b className="flex items-center gap-2"><span className="blink h-2 w-2 rounded-full bg-ok" aria-hidden="true" />Available now</b>
                  <span className="text-mute">Usually replies within a few hours (PH time)</span>
                </p>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <GlowCard className="h-full" faceClass="p-6 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">Send a quick brief</h3>
              <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium">
                    <span>Your name <span className="text-faint">(required)</span></span>
                    <input id="f-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                    {errors.name && <span id="e-name" className="text-sm font-normal text-warn">{errors.name}</span>}
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    <span>Email <span className="text-faint">(required)</span></span>
                    <input id="f-email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                    {errors.email && <span id="e-email" className="text-sm font-normal text-warn">{errors.email}</span>}
                  </label>
                </div>
                <label className="grid gap-2 text-sm font-medium">
                  What do you need?
                  <select name="need" className={field}>
                    {NEEDS.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Details
                  <textarea name="details" rows={4} placeholder="Your business, the goal, and your timeline" className={`${field} resize-y`} />
                </label>
                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-2 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 font-medium text-bg"
                >
                  <Copy size={17} aria-hidden="true" /> Copy brief & open email
                </motion.button>
                <p role="status" className="min-h-6 text-sm text-ok">{msg?.text}</p>
              </form>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Visits recorded before GoatCounter was added (carried over from the earlier hosting). */
const PREVIOUS_VISITS = 788;

/** Public total-visits counter: earlier visits plus GoatCounter's live total. Stays hidden until a real number arrives. */
function VisitCounter() {
  const [count, setCount] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("https://isaganig.goatcounter.com/counter/TOTAL.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const live = d && d.count != null ? parseInt(String(d.count).replace(/[^\d]/g, ""), 10) : NaN;
        if (alive && Number.isFinite(live)) setCount((PREVIOUS_VISITS + live).toLocaleString("en-US"));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (!count) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-mute" title="Total visits, counted without cookies">
      <span className="blink h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
      <Eye size={13} aria-hidden="true" />
      {count} visits
    </span>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-faint">
        <span>© 2019 Isagani Genterola. All rights reserved.</span>
        <VisitCounter />
        <span className="font-mono text-xs">GHL Specialist · Digital Marketing · Executive Assistant</span>
      </div>
    </footer>
  );
}
