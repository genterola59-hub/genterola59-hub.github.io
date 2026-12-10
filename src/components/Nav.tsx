import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { m } from "../data";

const LINKS = [
  ["projects", "Work"],
  ["websites", "Live sites"],
  ["workflow", "Workflows"],
  ["services", "Services"],
  ["experience", "Experience"],
  ["contact", "Contact"],
] as const;

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      let cur = "";
      for (const el of els) if (el.getBoundingClientRect().top < innerHeight * 0.4) cur = el.id;
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {}
    return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))] as const;
}

export default function Nav() {
  const active = useActiveSection();
  const [theme, toggle] = useTheme();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent" />
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-3 z-40 px-4"
      >
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-2 rounded-full border border-line bg-bg/70 p-1.5 pl-2 shadow-[var(--shadow)] backdrop-blur-xl">
          <a href="#top" className="mr-auto flex items-center gap-2.5 rounded-full pr-3">
            <span className="relative">
              <img src={m("avatar")} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-[50%_20%]" />
              <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-bg bg-ok" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <b className="block text-sm font-semibold">Isagani Genterola</b>
              <span className="block font-mono text-[11px] text-faint">Available for work</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {LINKS.map(([id, label]) => (
              <li key={id} className="relative">
                <a href={`#${id}`} className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors ${active === id ? "text-ink" : "text-mute hover:text-ink"}`}>
                  {label}
                </a>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-surface-2" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-mute transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="#contact" data-track="hire-me-nav" data-track-title="Hire me (menu)" className="hidden min-h-10 items-center rounded-full bg-ink px-5 text-sm font-medium text-bg sm:inline-flex">
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-ink hover:bg-surface-2 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-2 grid max-w-6xl gap-1 rounded-3xl border border-line bg-bg/95 p-2 backdrop-blur-xl md:hidden"
            >
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base hover:bg-surface-2">
                    {label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
