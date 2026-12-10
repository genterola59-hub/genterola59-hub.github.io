import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { LIVE_SITES, m } from "../data";
import { EASE, GlowCard, Reveal, SectionHead } from "./ui";

export default function LiveSites() {
  return (
    <section id="websites" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          kicker="Live websites"
          title={<>Client sites I built, <span className="em text-accent-ink">live right now.</span></>}
          lead="These are real client websites running on their own domains. Open any of them to see the work in action."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_SITES.map((s, i) => (
            <Reveal key={s.url} delay={i * 0.08} className="h-full">
              <GlowCard className="h-full" faceClass="flex flex-col">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Visit ${s.client} live website (opens in a new tab)`}
                  data-track={`live-site-${s.domain}`}
                  data-track-title={`Live site: ${s.client}`}
                  className="group flex h-full flex-col"
                >
                  {/* Browser frame */}
                  <div className="m-3 mb-0 overflow-hidden rounded-2xl border border-line bg-surface-2">
                    <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      </span>
                      <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-faint">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden="true" />
                        <span className="truncate">{s.domain}</span>
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-bg">
                      <motion.img
                        src={m(s.img)}
                        alt={`Homepage of ${s.client}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.6, ease: EASE }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">{s.tag}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ok">
                        <span className="blink h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" /> Live
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{s.client}</h3>
                    <p className="mt-2 flex-1 text-[15px] text-mute">{s.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                      Visit live site
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
