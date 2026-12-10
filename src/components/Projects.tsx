import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, Play, X } from "lucide-react";
import { CATS, m, PROJECTS, type Project } from "../data";
import { Chip, EASE, GlowCard, SectionHead } from "./ui";

export default function Projects() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => cat === "All" || p.cat === cat);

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
              onClick={() => setCat(k)}
              className={`relative min-h-10 cursor-pointer rounded-full px-4 text-sm transition-colors ${cat === k ? "text-bg" : "text-mute hover:text-ink"}`}
            >
              {cat === k && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="relative grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 8) * 0.04 }}
                className={p.wide && cat === "All" ? "sm:col-span-2" : ""}
              >
                <ProjectCard p={p} wide={!!p.wide && cat === "All"} onOpen={() => setOpen(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function ProjectCard({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: () => void }) {
  return (
    <GlowCard className="h-full">
      <button type="button" onClick={onOpen} className="group flex h-full w-full cursor-pointer flex-col gap-4 p-3 text-left" aria-label={`Open project: ${p.title}`}>
        <motion.div layoutId={`media-${p.id}`} className={`relative overflow-hidden rounded-2xl border border-line bg-surface-2 ${wide ? "h-72" : "h-56"}`}>
          <img
            src={m(p.imgs[0])}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-[object-position,transform] duration-[3500ms] ease-out group-hover:scale-[1.03] group-hover:object-bottom"
          />
          {p.video ? (
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg transition-transform group-hover:scale-110">
                <Play size={22} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          ) : (
            p.imgs.length > 1 && (
              <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                <Images size={13} aria-hidden="true" /> {p.imgs.length}
              </span>
            )
          )}
        </motion.div>
        <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">{p.tag}</span>
            <ArrowUpRight size={18} className="text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
          <p className="text-[15px] leading-relaxed text-mute">{p.desc}</p>
          <p className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
            {p.metric}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Tools used">
            {p.tools.slice(0, 4).map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-mute transition-colors group-hover:border-line-strong">
                {t}
              </li>
            ))}
            {p.tools.length > 4 && (
              <li className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-faint">+{p.tools.length - 4}</li>
            )}
          </ul>
        </div>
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
            <video src={p.video} poster={m(p.imgs[0])} controls playsInline className="max-h-[62dvh] w-auto max-w-full" />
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
