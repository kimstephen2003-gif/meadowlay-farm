import { useCallback, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EggExplorer from "./components/EggExplorer";
import CartonBuilder from "./components/CartonBuilder";
import Story from "./components/Story";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import {
  cartCount,
  makeCartKey,
  type CartItem,
  type CartonId,
  type PlanId,
} from "./lib/products";

function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const addToCart = useCallback(
    (cartonId: CartonId, plan: PlanId, qty: number) => {
      const key = makeCartKey(cartonId, plan);
      setItems((previous) => {
        const existing = previous.find((item) => item.key === key);
        if (existing) {
          return previous.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item,
          );
        }
        return [...previous, { key, cartonId, plan, qty }];
      });
      setCartOpen(true);
    },
    [],
  );

  const changeQty = useCallback((key: string, delta: number) => {
    setItems((previous) =>
      previous.flatMap((item) => {
        if (item.key !== key) return [item];
        const nextQty = item.qty + delta;
        return nextQty <= 0 ? [] : [{ ...item, qty: nextQty }];
      }),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((previous) => previous.filter((item) => item.key !== key));
  }, []);

  const count = useMemo(() => cartCount(items), [items]);

  return (
    <div className="min-h-svh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <Navbar cartCount={count} onOpenCart={openCart} />

      <main id="main">
        <Hero />
        <EggExplorer />
        <CartonBuilder onAdd={addToCart} />
        <Story />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        items={items}
        onChangeQty={changeQty}
        onRemove={removeItem}
      />
    </div>
  );
}

export default App;
