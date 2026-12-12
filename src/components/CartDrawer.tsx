import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import {
  CARTONS,
  PLANS,
  cartCount,
  cartSubtotal,
  formatUSD,
  type CartItem,
} from "../lib/products";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onChangeQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

export default function CartDrawer({
  open,
  onClose,
  items,
  onChangeQty,
  onRemove,
}: CartDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const subtotal = cartSubtotal(items);
  const count = cartCount(items);
  const hasSubscription = items.some((item) => item.plan !== "once");

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Your basket"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-[-30px_0_60px_-30px_rgba(28,25,23,0.35)]"
          >
            <header className="flex items-start justify-between gap-4 border-b border-stone px-6 py-5">
              <div>
                <span className="eyebrow text-ink/40">The farmstand</span>
                <h2 className="mt-1.5 font-display text-[1.6rem] font-light tracking-[-0.02em] text-ink">
                  Your basket
                </h2>
                <p className="mt-1 text-[0.72rem] text-ink/45">
                  {count === 0
                    ? "Nothing gathered yet"
                    : `${count} ${count === 1 ? "carton" : "cartons"} · gathered fresh to order`}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close basket"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-stone text-ink/60 transition-colors hover:border-ink/40 hover:text-ink"
              >
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-stone bg-sand/60 text-terracotta">
                    <ShoppingBag size={22} strokeWidth={1.3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.35rem] font-light tracking-[-0.02em] text-ink">
                    Your basket is waiting.
                  </h3>
                  <p className="mt-2 max-w-[16rem] text-[0.8rem] leading-relaxed text-ink/50">
                    Choose a dozen or a family flat and we&rsquo;ll gather it
                    this Thursday.
                  </p>
                  <a
                    href="#farmstand"
                    onClick={onClose}
                    className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-cream transition-colors hover:bg-terracotta"
                  >
                    Choose your carton
                    <ArrowRight
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => {
                    const carton = CARTONS[item.cartonId];
                    const plan = PLANS[item.plan];
                    return (
                      <li key={item.key} className="flex gap-4">
                        <div className="h-[4.75rem] w-[4.75rem] shrink-0 overflow-hidden rounded-xl border border-stone bg-sand/70 p-1">
                          <img
                            src={carton.image}
                            alt={carton.name}
                            className="mix-blend-multiply h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-[0.85rem] font-medium text-ink">
                                {carton.nickname}
                              </p>
                              <p className="mt-0.5 text-[0.7rem] text-ink/45">
                                {carton.eggs} eggs · {plan.short}
                              </p>
                            </div>
                            <p className="shrink-0 text-[0.85rem] font-medium tabular-nums text-ink">
                              {formatUSD(carton.price * item.qty)}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex h-8 items-center rounded-full border border-stone px-1">
                              <button
                                type="button"
                                onClick={() => onChangeQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${carton.nickname}`}
                                className="grid h-6 w-6 place-items-center rounded-full text-ink/70 transition-colors hover:bg-sand hover:text-ink"
                              >
                                <Minus
                                  size={12}
                                  strokeWidth={1.9}
                                  aria-hidden="true"
                                />
                              </button>
                              <span className="w-7 text-center text-[0.72rem] font-medium tabular-nums text-ink">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onChangeQty(item.key, 1)}
                                aria-label={`Increase quantity of ${carton.nickname}`}
                                className="grid h-6 w-6 place-items-center rounded-full text-ink/70 transition-colors hover:bg-sand hover:text-ink"
                              >
                                <Plus
                                  size={12}
                                  strokeWidth={1.9}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink/35 transition-colors hover:text-terracotta"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-stone bg-cream px-6 pb-6 pt-5">
                <dl className="space-y-2.5 text-[0.82rem]">
                  <div className="flex items-center justify-between">
                    <dt className="text-ink/55">Subtotal</dt>
                    <dd className="tabular-nums text-ink">
                      {formatUSD(subtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="flex items-center gap-1.5 text-ink/55">
                      <Truck
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Delivery
                    </dt>
                    <dd className="text-moss">Free</dd>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-stone pt-3">
                    <dt className="text-[0.9rem] font-medium text-ink">Total</dt>
                    <dd className="font-display text-[1.25rem] tracking-[-0.01em] tabular-nums text-ink">
                      {formatUSD(subtotal)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 flex items-start gap-2 text-[0.68rem] leading-relaxed text-ink/40">
                  <Leaf
                    size={13}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-moss"
                  />
                  {hasSubscription
                    ? "Subscriptions arrive Thursday morning. Skip, pause, or cancel before the gather."
                    : "Gathered Thursday and at your door within 24 hours. Free within 12 miles."}
                </p>

                <button
                  type="button"
                  className="group mt-4 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-[0.8rem] font-medium text-cream transition-colors hover:bg-terracotta"
                >
                  Continue to checkout
                  <ArrowRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
                <p className="mt-2.5 text-center text-[0.62rem] uppercase tracking-[0.16em] text-ink/35">
                  Secure checkout · Cancel anytime
                </p>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
