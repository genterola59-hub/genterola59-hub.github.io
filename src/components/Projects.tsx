import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, Play, X } from "lucide-react";
import { CATS, m, PROJECTS, type Project } from "../data";
import { Chip, EASE, GlowCard, SectionHead } from "./ui";

/** Short heading shown above the grid for visual tabs. */
const TAB_INTRO: Record<string, { kicker: string; title: string; em: string; lead: string }> = {
  All: {
    kicker: "All work",
    title: "Systems, content and design that",
    em: "move the business.",
    lead: "My strongest work at a glance: GoHighLevel builds and automations first, then a row of reels. Use the tabs or the button below to see everything.",
  },
  GHL: {
    kicker: "GoHighLevel",
    title: "Funnels and workflows that",
    em: "run on their own.",
    lead: "Funnels, websites, win-back and round-robin workflows, email campaigns and sub-account setup, built inside GoHighLevel for real clients.",
  },
  Automations: {
    kicker: "Automations",
    title: "Hours of busywork,",
    em: "done in seconds.",
    lead: "n8n workflows that turn long videos into scheduled Shorts, and find new jobs and draft cover letters for approval.",
  },
  Marketing: {
    kicker: "Marketing",
    title: "Content plans that",
    em: "bring people in.",
    lead: "Weekly content campaigns, engagement stories, Facebook Ads and reporting that keep a brand visible and turn viewers into booked calls.",
  },
  EA: {
    kicker: "Executive assistant",
    title: "The admin behind",
    em: "a smooth week.",
    lead: "Hiring, onboarding and day-to-day operations support that keeps founders focused on clients.",
  },
  Reels: {
    kicker: "Video reels",
    title: "Short videos that",
    em: "stop the scroll.",
    lead: "Vertical reels I edited for Valley Insurance Professionals: captions, motion graphics and AI voice. They play on their own; tap any reel to watch it with sound.",
  },
  Design: {
    kicker: "Graphic design",
    title: "Designs that",
    em: "speak for themselves.",
    lead: "Social posts, carousels, personal branding and print layouts. Tap any card to see every design in the set.",
  },
};

/** The short "All work" view: GHL and automations first, ending on a row of reels. */
const FEATURED = ["funnel", "winback", "roundrobin", "website", "n8nclip", "jobhunter", "reel-facts", "reel-review", "reel-ugc", "reel-sonia2"];
const FIRST = ["GHL", "Automations"];
const rank = (c: string) => (FIRST.includes(c) ? FIRST.indexOf(c) : FIRST.length);

export default function Projects() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => cat === "All" || p.cat === cat);
  // In "All work", GoHighLevel builds come first, then automations, then everything else in its usual order.
  if (cat === "All") list.sort((a, b) => rank(a.cat) - rank(b.cat));
  // "All work" opens on a short featured set; the button reveals the rest.
  const [showAll, setShowAll] = useState(false);
  const shown = cat === "All" && !showAll ? FEATURED.map((id) => list.find((p) => p.id === id)!).filter(Boolean) : list;

  return (
    <section id="projects" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          kicker="Selected work"
          title={<>Real work, <span className="em text-accent-ink">real screens.</span></>}
          lead="GoHighLevel builds, automations, marketing and design I've delivered for clients. Open any project for the full screenshots and the story behind it."
        />

        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-1 rounded-3xl border border-line bg-surface p-1 sm:w-fit lg:rounded-full">
          {CATS.map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={cat === k}
              onClick={() => { setCat(k); setShowAll(false); }}
              className={`relative min-h-10 cursor-pointer rounded-full px-4 text-sm transition-colors ${cat === k ? "text-bg" : "text-mute hover:text-ink"}`}
            >
              {cat === k && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {TAB_INTRO[cat] && (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">{TAB_INTRO[cat].kicker}</span>
              <h3 className="mt-2 text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
                {TAB_INTRO[cat].title} <span className="em text-accent-ink">{TAB_INTRO[cat].em}</span>
              </h3>
              <p className="mt-3 max-w-[60ch] text-mute">{TAB_INTRO[cat].lead}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.ul layout className="relative grid grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 8) * 0.04 }}
                className={p.wide && cat === "All" ? "sm:col-span-2" : ""}
              >
                <ProjectCard p={p} wide={!!p.wide && cat === "All"} tall={cat === "Reels" || (cat === "All" && !showAll)} onOpen={() => setOpen(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {cat === "All" && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (showAll) document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                setShowAll((v) => !v);
              }}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-6 font-medium text-ink transition-colors hover:bg-surface-2"
            >
              {showAll ? "Show fewer projects" : `See all ${list.length} projects`}
              <ChevronRight size={17} className={`transition-transform ${showAll ? "-rotate-90" : "rotate-90"}`} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function ProjectCard({ p, wide, tall, onOpen }: { p: Project; wide: boolean; tall: boolean; onOpen: () => void }) {
  if (!p.video && (p.cat === "Design" || /^(sb|va|ybl|efr)-/.test(p.id))) return <VisualCard p={p} wide={wide} onOpen={onOpen} />;
  return (
    <GlowCard className="h-full">
      <button type="button" onClick={onOpen} className="group flex h-full w-full cursor-pointer flex-col gap-3 p-2.5 text-left" aria-label={`Open project: ${p.title}`}>
        <motion.div layoutId={`media-${p.id}`} className={`relative overflow-hidden rounded-2xl border border-line bg-surface-2 ${p.video && tall ? "aspect-[9/16]" : wide ? "h-48" : "h-40"}`}>
          {p.video ? (
            <AutoVideo src={p.video} poster={m(p.imgs[0])} />
          ) : (
            <img
              src={m(p.imgs[0])}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-top transition-[object-position,transform] duration-[3500ms] ease-out group-hover:scale-[1.03] group-hover:object-bottom"
            />
          )}
          {p.video ? (
            <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
              <Play size={12} fill="currentColor" aria-hidden="true" /> Tap for sound
            </span>
          ) : (
            p.imgs.length > 1 && (
              <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                <Images size={13} aria-hidden="true" /> {p.imgs.length}
              </span>
            )
          )}
        </motion.div>
        <div className="flex flex-1 flex-col gap-1.5 px-1.5 pb-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">{p.tag}</span>
            <ArrowUpRight size={18} className="text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold leading-snug tracking-[-0.01em]">{p.title}</h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-mute">{p.desc}</p>
          <p className="mt-auto flex items-center gap-2 pt-1 text-xs font-medium text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
            {p.metric}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Tools used">
            {p.tools.slice(0, 3).map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-mute transition-colors group-hover:border-line-strong">
                {t}
              </li>
            ))}
            {p.tools.length > 3 && (
              <li className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-faint">+{p.tools.length - 3}</li>
            )}
          </ul>
        </div>
      </button>
    </GlowCard>
  );
}

/** Muted, looping reel that autoplays in the card; the modal plays it with sound. */
function AutoVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && v.paused) v.play().catch(() => {}); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} className="h-full w-full object-cover object-center" />;
}

/** Image-first card for graphic design: big visuals, just a tag and title. Details stay in the modal. */
function VisualCard({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: () => void }) {
  const shown = wide ? p.imgs.slice(0, 3) : p.imgs.slice(0, 1);
  return (
    <GlowCard className="h-full">
      <button type="button" onClick={onOpen} className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[inherit] p-2 text-left" aria-label={`Open project: ${p.title}`}>
        <motion.div layoutId={`media-${p.id}`} className={`relative grid h-80 gap-2 overflow-hidden rounded-2xl ${wide ? "grid-cols-3" : "grid-cols-1"}`}>
          {shown.map((k) => (
            <img key={k} src={m(k)} alt="" loading="lazy" className="h-full w-full rounded-xl bg-surface-2 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
          ))}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden="true" />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">{p.tag}</span>
              <span className="mt-1 block text-base font-semibold leading-tight tracking-[-0.01em]">{p.title}</span>
            </span>
            {p.imgs.length > 1 && (
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[11px] backdrop-blur">
                <Images size={13} aria-hidden="true" /> {p.imgs.length}
              </span>
            )}
          </span>
        </motion.div>
      </button>
    </GlowCard>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const many = !p.video && p.imgs.length > 1;
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + p.imgs.length) % p.imgs.length);
  };

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, a, video, [tabindex]:not([tabindex='-1'])");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30, transition: { duration: 0.2 } }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative max-h-[94dvh] w-full max-w-5xl overflow-y-auto rounded-t-[28px] border border-line bg-surface p-4 shadow-2xl sm:rounded-[28px] sm:p-6"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute top-4 right-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-surface-2/90 backdrop-blur transition-colors hover:bg-surface-2"
        >
          <X size={20} />
        </button>

        <motion.div layoutId={`media-${p.id}`} className="relative grid min-h-[260px] place-items-center overflow-hidden rounded-2xl border border-line bg-surface-2">
          {p.video ? (
            <video src={p.video} poster={m(p.imgs[0])} controls autoPlay playsInline className="max-h-[62dvh] w-auto max-w-full" />
          ) : (
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.img
                key={i}
                src={m(p.imgs[i])}
                alt={`${p.title}, screenshot ${i + 1} of ${p.imgs.length}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40, transition: { duration: 0.2 } }}
                transition={{ duration: 0.35, ease: EASE }}
                className="max-h-[62dvh] w-auto max-w-full object-contain"
              />
            </AnimatePresence>
          )}
          {many && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 backdrop-blur hover:bg-surface">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 backdrop-blur hover:bg-surface">
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </motion.div>

        {many && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {p.imgs.map((k, j) => (
              <button
                key={k}
                type="button"
                onClick={() => { setDir(j > i ? 1 : -1); setI(j); }}
                aria-label={`Show image ${j + 1}`}
                aria-current={j === i}
                className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity ${j === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <img src={m(k)} alt="" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5, ease: EASE }} className="px-1 pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">{p.tag}</span>
          <h2 id="modal-title" className="mt-2 text-3xl font-semibold tracking-[-0.03em]">{p.title}</h2>
          <p className="mt-3 max-w-[70ch] text-mute">{p.desc}</p>
          <dl className="mt-6 grid gap-4 md:grid-cols-3">
            {[["The challenge", p.problem], ["What I built", p.build], ["Result", p.result]].map(([t, d], j) => (
              <div key={t} className={`rounded-2xl border p-4 ${j === 2 ? "border-ok/30 bg-ok/5" : "border-line bg-surface-2/60"}`}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{t}</dt>
                <dd className="m-0 mt-2 text-[15px] leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
