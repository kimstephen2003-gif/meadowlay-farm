import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import { EASE } from "../lib/motion";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "The Flock", href: "#flock" },
  { label: "Egg Varieties", href: "#varieties" },
  { label: "Farmstand", href: "#farmstand" },
];

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleOpenCart = () => {
    setMenuOpen(false);
    onOpenCart();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone/70 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-baseline gap-1.5 focus-visible:outline-offset-4"
        >
          <span className="font-display text-[1.4rem] font-medium tracking-[-0.025em] text-ink sm:text-[1.55rem]">
            Meadowlay
          </span>
          <span className="font-display text-[1.4rem] font-light italic tracking-[-0.02em] text-terracotta sm:text-[1.55rem]">
            Farm
          </span>
          <span
            aria-hidden="true"
            className="mb-1.5 h-1.5 w-1.5 rounded-full bg-terracotta/70 transition-transform duration-500 group-hover:scale-125"
          />
        </a>

        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center gap-10 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/55 transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#farmstand"
            className="hidden rounded-full border border-ink/15 px-4 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta lg:inline-flex"
          >
            Order eggs
          </a>
          <button
            type="button"
            onClick={handleOpenCart}
            aria-label={`Open basket, ${cartCount} ${cartCount === 1 ? "carton" : "cartons"}`}
            className="relative inline-flex items-center gap-2.5 rounded-full border border-stone bg-cream/60 px-4 py-2.5 text-ink transition-colors hover:border-ink/40"
          >
            <ShoppingBag size={17} strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.18em] sm:inline">
              Basket
            </span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                  className="absolute -right-1 -top-1 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-terracotta px-1 text-[0.62rem] font-semibold tabular-nums text-cream"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-[2.6rem] w-[2.6rem] place-items-center rounded-full border border-stone bg-cream/60 text-ink transition-colors hover:border-ink/40 md:hidden"
          >
            {menuOpen ? (
              <X size={17} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu size={17} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile primary"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="overflow-hidden border-t border-stone/70 bg-cream/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto max-w-[1240px] px-5 py-5 sm:px-8">
              <div className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-stone/60 py-3.5 text-[0.95rem] text-ink/70 transition-colors hover:text-ink"
                  >
                    {link.label}
                    <ArrowRight
                      size={15}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-ink/30"
                    />
                  </a>
                ))}
              </div>
              <a
                href="#farmstand"
                onClick={() => setMenuOpen(false)}
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-ink text-[0.72rem] font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terracotta"
              >
                Shop the farmstand
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
