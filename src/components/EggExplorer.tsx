import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EGG_VARIETIES, type EggId } from "../lib/products";
import { EASE } from "../lib/motion";
import Reveal from "./Reveal";

const EGG_IDS: EggId[] = ["brown", "white"];

function SpecBar({
  label,
  value,
  active,
}: {
  label: string;
  value: number;
  active: EggId;
}) {
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink/50">
          {label}
        </span>
        <span className="font-display text-sm tabular-nums text-ink/75">
          {value}
          <span className="text-[0.6rem] text-ink/35"> / 100</span>
        </span>
      </div>
      <div className="mt-2 h-px w-full bg-stone">
        <motion.div
          key={active}
          className="h-px bg-terracotta"
          initial={reduce ? undefined : { width: 0 }}
          animate={reduce ? undefined : { width: `${value}%` }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        />
      </div>
    </div>
  );
}

export default function EggExplorer() {
  const [active, setActive] = useState<EggId>("brown");
  const reduce = useReducedMotion();
  const egg = EGG_VARIETIES[active];

  return (
    <section
      id="varieties"
      className="border-t border-stone/70 bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-8 bg-terracotta/70"
                  aria-hidden="true"
                />
                <span className="eyebrow text-ink/50">Egg varieties</span>
              </div>
              <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(2.15rem,4.3vw,3.6rem)] font-light leading-[1.03] tracking-[-0.03em] text-ink">
                Two breeds. One
                <br className="hidden sm:block" />{" "}
                <em className="italic text-terracotta">uncompromising</em>{" "}
                standard.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/55 md:pb-2">
              Same pasture, same patience, two distinct characters. Switch
              between the flock&rsquo;s heritage layers and taste the
              difference a breed makes.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-stone/80 bg-sand/70">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_28%,rgba(255,255,255,0.55),transparent_70%)]"
              />
              <span className="absolute left-6 top-6 z-10 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ink/35">
                No. {active === "brown" ? "01" : "02"} / 02
              </span>
              <span className="absolute right-6 top-6 z-10 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ink/35">
                Nest-laid
              </span>
              <AnimatePresence initial={false}>
                <motion.img
                  key={active}
                  src={egg.image}
                  alt={`${egg.name} egg from our ${egg.breed} hens`}
                  initial={
                    reduce ? undefined : { opacity: 0, scale: 0.94, y: 14 }
                  }
                  animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduce ? undefined : { opacity: 0, scale: 1.04, y: -10 }
                  }
                  transition={{ duration: 0.55, ease: EASE }}
                  className="mix-blend-multiply absolute inset-0 h-full w-full object-contain p-6 sm:p-10"
                />
              </AnimatePresence>
              <div className="absolute inset-x-6 bottom-5 z-10 flex items-center justify-between border-t border-ink/10 pt-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
                <span>{egg.specs.size}</span>
                <span className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: egg.swatch }}
                  />
                  {egg.breed}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Egg varieties"
              className="flex gap-8 border-b border-stone"
            >
              {EGG_IDS.map((id) => {
                const variety = EGG_VARIETIES[id];
                const selected = id === active;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`egg-panel-${id}`}
                    onClick={() => setActive(id)}
                    className={`relative flex items-center gap-2.5 pb-4 text-left text-[0.78rem] font-medium transition-colors ${
                      selected
                        ? "text-ink"
                        : "text-ink/40 hover:text-ink/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-2.5 rounded-[50%] border border-ink/10"
                      style={{ backgroundColor: variety.swatch }}
                    />
                    {variety.shortName}
                    {selected && (
                      <motion.span
                        layoutId="egg-tab-indicator"
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-terracotta"
                        transition={{ type: "spring", stiffness: 480, damping: 38 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`egg-panel-${active}`}
              role="tabpanel"
              className="pt-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduce ? undefined : { opacity: 0, y: 12 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="eyebrow text-terracotta">{egg.breed}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
                    {egg.name}
                  </h3>
                  <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-ink/60">
                    {egg.description}
                  </p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <SpecBar
                      label="Shell strength"
                      value={egg.specs.shellStrength}
                      active={active}
                    />
                    <SpecBar
                      label="Yolk richness"
                      value={egg.specs.yolkRichness}
                      active={active}
                    />
                  </div>

                  <div className="mt-8 grid gap-6 border-t border-stone pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                        In the paddock
                      </p>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                        {egg.forage}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                        Reaches its best
                      </p>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                        {egg.bestFor}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#farmstand"
                    className="group mt-8 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[0.78rem] font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    Build your dozen
                    <ArrowRight
                      size={14}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
