import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

const FOOTER_LINKS = [
  { label: "The Flock", href: "#flock" },
  { label: "Egg Varieties", href: "#varieties" },
  { label: "Farmstand", href: "#farmstand" },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="border-t border-stone/70 bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-20">
          <div>
            <a
              href="#top"
              className="inline-flex items-baseline gap-1.5 focus-visible:outline-offset-4"
            >
              <span className="font-display text-[1.85rem] font-medium tracking-[-0.03em] text-ink">
                Meadowlay
              </span>
              <span className="font-display text-[1.85rem] font-light italic tracking-[-0.02em] text-terracotta">
                Farm
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[0.85rem] leading-relaxed text-ink/55">
              A small heritage egg farm on the eastern slope of the valley.
              Pasture-raised, hand-gathered, and delivered while the yolks are
              still standing tall.
            </p>

            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 sm:max-w-md">
              <div>
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                  Visit
                </dt>
                <dd className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                  1140 Willow Bend Road
                  <br />
                  Meadowlay, VA 24401
                </dd>
              </div>
              <div>
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                  Farmstand
                </dt>
                <dd className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                  Thursday – Sunday
                  <br />
                  8 am – 4 pm
                </dd>
              </div>
              <div>
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                  Write
                </dt>
                <dd className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                  <a
                    href="mailto:hello@meadowlay.farm"
                    className="transition-colors hover:text-terracotta"
                  >
                    hello@meadowlay.farm
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
                  Call
                </dt>
                <dd className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">
                  <a
                    href="tel:+15405550148"
                    className="transition-colors hover:text-terracotta"
                  >
                    (540) 555-0148
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:pt-1">
            <span className="eyebrow text-terracotta">The Sunday Letter</span>
            <h3 className="mt-4 max-w-[18ch] font-display text-[clamp(1.6rem,2.8vw,2.15rem)] font-light leading-[1.12] tracking-[-0.025em] text-ink">
              A short note from the pasture, once a week.
            </h3>
            <p className="mt-3 max-w-sm text-[0.82rem] leading-relaxed text-ink/55">
              Harvest news, new breeds, farmstand hours, and the occasional
              recipe. No noise, ever.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-terracotta/30 bg-terracotta/[0.06] px-4 py-3 text-[0.8rem] text-ink/75"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-cream">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                You&rsquo;re on the list. See you Sunday.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex items-center rounded-full border border-stone bg-cream p-1 transition-colors focus-within:border-ink/40"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@morning.com"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-ink outline-none placeholder:text-ink/35"
                />
                <button
                  type="submit"
                  className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terracotta"
                >
                  Join
                  <ArrowRight
                    size={13}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            )}

            <p className="mt-4 text-[0.68rem] leading-relaxed text-ink/35">
              By subscribing you agree to our gentle, infrequent emails. Unsubscribe
              in one click.
            </p>
          </div>
        </div>

        <div className="overflow-hidden border-t border-stone/70 pt-10">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-display text-[clamp(2.4rem,11vw,9.5rem)] font-light leading-[0.8] tracking-[-0.045em] text-ink/[0.055]"
          >
            Meadowlay Farm
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-stone/70 py-6 text-[0.68rem] text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Meadowlay Farm. All rights reserved.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-terracotta"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="italic">Grown slow. Gathered kind.</p>
        </div>
      </div>
    </footer>
  );
}
