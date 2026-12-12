import { Sun, Sunrise, Truck } from "lucide-react";
import Reveal from "./Reveal";

const FIELD_NOTES = [
  {
    number: "01",
    icon: Sunrise,
    title: "A new paddock, every morning",
    body: "Our mobile coops move each day, so the hens always wake to fresh grass, clover, and a clean patch of sky. The pasture rests behind them for forty-eight days before we return.",
  },
  {
    number: "02",
    icon: Sun,
    title: "Gathered at golden hour",
    body: "Nests are checked as the light comes over the ridge. Eggs are lifted by hand, date-stamped, and laid flat in molded pulp — never washed, so the bloom stays sealed.",
  },
  {
    number: "03",
    icon: Truck,
    title: "At your door in 24 hours",
    body: "What is gathered in the morning is packed and delivered the same evening. No warehouse, no cold chain — just a short drive from our nest boxes to your kitchen.",
  },
];

export default function Story() {
  return (
    <section
      id="flock"
      className="border-t border-stone/70 bg-[#F8F4EC] py-20 sm:py-24 lg:py-32"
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
                <span className="eyebrow text-ink/50">The flock</span>
              </div>
              <h2 className="mt-4 max-w-[22ch] font-display text-[clamp(2.15rem,4.3vw,3.6rem)] font-light leading-[1.03] tracking-[-0.03em] text-ink">
                The flock keeps
                <br className="hidden sm:block" />{" "}
                <em className="italic text-terracotta">the schedule.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/55 md:pb-2">
              Nine paddocks, one slow rotation, and a great deal of clover. We
              follow the hens rather than the other way around — and the eggs
              show it.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-stone pt-10 md:grid-cols-3">
          {FIELD_NOTES.map((note, index) => {
            const Icon = note.icon;
            return (
              <Reveal key={note.number} delay={index * 0.08}>
                <article className="group flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[1.6rem] leading-none tracking-[-0.02em] text-terracotta/80">
                      {note.number}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-stone bg-cream/60 text-terracotta transition-colors duration-500 group-hover:border-terracotta/40 group-hover:bg-cream">
                      <Icon size={17} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-[1.5rem] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/60">
                    {note.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <figure className="grid gap-8 border-y border-stone py-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14 lg:py-16">
            <span
              aria-hidden="true"
              className="font-display text-[5.5rem] leading-[0.6] text-terracotta/40"
            >
              &ldquo;
            </span>
            <div>
              <blockquote className="max-w-[46rem] font-display text-[clamp(1.45rem,2.6vw,2.15rem)] font-light leading-[1.28] tracking-[-0.02em] text-ink/85">
                We don&rsquo;t rush the hens. They set the pace, the pasture
                sets the flavour, and the eggs follow. That&rsquo;s the whole
                method.
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                <span className="h-px w-6 bg-terracotta/60" aria-hidden="true" />
                Maren Holt · Second-generation steward
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <Reveal className="mt-10">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "22", label: "Acres in rotation" },
              { value: "9", label: "Mobile paddocks" },
              { value: "48 hr", label: "Pasture rest" },
              { value: "100%", label: "Heritage breeds" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[1.65rem] leading-none tracking-[-0.02em] text-ink">
                  {stat.value}
                </dd>
                <p className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
