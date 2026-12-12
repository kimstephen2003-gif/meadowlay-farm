import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import {
  CARTONS,
  PLANS,
  formatUSD,
  type CartonId,
  type PlanId,
} from "../lib/products";
import { EASE } from "../lib/motion";
import Reveal from "./Reveal";

interface CartonBuilderProps {
  onAdd: (cartonId: CartonId, plan: PlanId, qty: number) => void;
}

const CARTON_IDS: CartonId[] = ["dozen", "flat"];
const PLAN_IDS: PlanId[] = ["once", "weekly", "biweekly"];

export default function CartonBuilder({ onAdd }: CartonBuilderProps) {
  const [cartonId, setCartonId] = useState<CartonId>("dozen");
  const [plan, setPlan] = useState<PlanId>("once");
  const [qty, setQty] = useState(1);
  const reduce = useReducedMotion();

  const carton = CARTONS[cartonId];
  const total = carton.price * qty;

  return (
    <section
      id="farmstand"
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
                <span className="eyebrow text-ink/50">The farmstand</span>
              </div>
              <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(2.15rem,4.3vw,3.6rem)] font-light leading-[1.03] tracking-[-0.03em] text-ink">
                Build your
                <br className="hidden sm:block" />{" "}
                <em className="italic text-terracotta">morning box.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/55 md:pb-2">
              Choose a carton and a delivery rhythm. Everything is packed the
              evening it&rsquo;s gathered, in molded pulp you can compost with
              the shells.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-stone/80 bg-sand/70">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(110%_90%_at_50%_30%,rgba(255,255,255,0.55),transparent_72%)]"
              />
              <span className="absolute left-6 top-6 z-10 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ink/35">
                Molded pulp · home compostable
              </span>
              <AnimatePresence initial={false}>
                <motion.img
                  key={cartonId}
                  src={carton.image}
                  alt={carton.name}
                  initial={
                    reduce ? undefined : { opacity: 0, scale: 0.95, y: 12 }
                  }
                  animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduce ? undefined : { opacity: 0, scale: 1.03, y: -10 }
                  }
                  transition={{ duration: 0.55, ease: EASE }}
                  className="mix-blend-multiply absolute inset-0 h-full w-full object-contain p-6 sm:p-10"
                />
              </AnimatePresence>
              <div className="absolute bottom-5 right-5 z-10 rounded-full border border-stone bg-cream/95 px-3.5 py-1.5 font-display text-sm tracking-[-0.01em] text-ink shadow-[0_8px_24px_-18px_rgba(28,25,23,0.5)]">
                {formatUSD(carton.price)}
              </div>
              <span className="absolute bottom-6 left-6 z-10 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                {carton.eggs} fresh eggs
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                01 — Choose your carton
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {CARTON_IDS.map((id) => {
                  const option = CARTONS[id];
                  const selected = id === cartonId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCartonId(id)}
                      aria-pressed={selected}
                      className={`relative rounded-2xl border p-4 text-left transition-colors ${
                        selected
                          ? "border-terracotta bg-terracotta/[0.045]"
                          : "border-stone bg-transparent hover:border-ink/30"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-display text-[1.15rem] leading-tight tracking-[-0.015em] text-ink">
                          {option.nickname}
                        </span>
                        <span
                          className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
                            selected
                              ? "border-terracotta bg-terracotta text-cream"
                              : "border-ink/20 text-transparent"
                          }`}
                        >
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                        </span>
                      </span>
                      <span className="mt-1 block text-[0.72rem] text-ink/50">
                        {option.name}
                      </span>
                      <span className="mt-0.5 block text-[0.68rem] text-ink/35">
                        {option.note}
                      </span>
                      <span className="mt-4 block font-display text-lg tabular-nums text-ink">
                        {formatUSD(option.price)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-8 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                02 — Delivery rhythm
              </p>
              <div className="mt-3 space-y-2">
                {PLAN_IDS.map((id) => {
                  const option = PLANS[id];
                  const selected = id === plan;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPlan(id)}
                      aria-pressed={selected}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-terracotta bg-terracotta/[0.045]"
                          : "border-stone hover:border-ink/30"
                      }`}
                    >
                      <span>
                        <span className="block text-[0.82rem] font-medium text-ink">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-[0.72rem] text-ink/50">
                          {option.note}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                          selected ? "border-terracotta" : "border-ink/20"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="plan-dot"
                            className="h-2 w-2 rounded-full bg-terracotta"
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 32,
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-8 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                03 — Quantity
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex h-12 items-center justify-between rounded-full border border-stone px-1.5 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    aria-label="Decrease quantity"
                    disabled={qty === 1}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-sand disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Minus size={14} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-8 text-center text-sm font-medium tabular-nums text-ink"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.min(20, value + 1))}
                    aria-label="Increase quantity"
                    className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
                  >
                    <Plus size={14} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAdd(cartonId, plan, qty)}
                  className="group inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-[0.8rem] font-medium text-cream transition-colors hover:bg-terracotta"
                >
                  <ShoppingBag
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  Add to basket
                  <span aria-hidden="true" className="text-cream/40">
                    ·
                  </span>
                  <span className="tabular-nums">{formatUSD(total)}</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.7rem] text-ink/45">
                <span className="inline-flex items-center gap-1.5">
                  <Truck size={13} strokeWidth={1.5} aria-hidden="true" />
                  Free delivery within 12 miles
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                  Skip, pause, or cancel anytime
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
