export type EggId = "brown" | "white";
export type CartonId = "dozen" | "flat";
export type PlanId = "once" | "weekly" | "biweekly";

export interface EggVariety {
  id: EggId;
  name: string;
  shortName: string;
  breed: string;
  image: string;
  swatch: string;
  tagline: string;
  description: string;
  forage: string;
  bestFor: string;
  specs: {
    shellStrength: number;
    yolkRichness: number;
    size: string;
  };
}

export const EGG_VARIETIES: Record<EggId, EggVariety> = {
  brown: {
    id: "brown",
    name: "Heritage Terracotta Brown",
    shortName: "Terracotta Brown",
    breed: "Rhode Island Red",
    image: `${import.meta.env.BASE_URL}assets/egg-brown.png`,
    swatch: "#9c5a3c",
    tagline: "The deep-shelled classic of the pasture.",
    description:
      "A slow-maturing heritage layer with a shell the colour of fired clay. Rich, custard-thick yolks and a clean, buttery finish — the egg our regulars build their whole week around.",
    forage: "Red clover, orchard grass, and a rotating salad of brassicas and chicory.",
    bestFor: "Soft-boiled, pasta, Sunday baking",
    specs: {
      shellStrength: 94,
      yolkRichness: 97,
      size: "Medium–Large · 58–66g",
    },
  },
  white: {
    id: "white",
    name: "Pasture Chalk White",
    shortName: "Chalk White",
    breed: "White Leghorn",
    image: `${import.meta.env.BASE_URL}assets/egg-white.png`,
    swatch: "#e8e2d4",
    tagline: "Pale shell, bright yolk, buoyant white.",
    description:
      "An elegant, high-laying heirloom with a chalk-white shell and a yolk that stands tall in the pan. Lighter and more delicate on the palate, with a reliably clean albumen.",
    forage: "Timothy, white clover, and sun-warmed legume paddocks.",
    bestFor: "Poached, meringue, delicate custards",
    specs: {
      shellStrength: 88,
      yolkRichness: 86,
      size: "Medium–Large · 56–64g",
    },
  },
};

export interface Carton {
  id: CartonId;
  name: string;
  nickname: string;
  eggs: number;
  price: number;
  image: string;
  blurb: string;
  note: string;
}

export const CARTONS: Record<CartonId, Carton> = {
  dozen: {
    id: "dozen",
    name: "12-Egg Molded Pulp Dozen",
    nickname: "The Dozen",
    eggs: 12,
    price: 8.5,
    image: `${import.meta.env.BASE_URL}assets/carton-12.png`,
    blurb: "Our everyday carton, pressed from recycled paper and home compostable.",
    note: "A week of good mornings.",
  },
  flat: {
    id: "flat",
    name: "24-Egg Family Flat",
    nickname: "The Family Flat",
    eggs: 24,
    price: 15.5,
    image: `${import.meta.env.BASE_URL}assets/carton-24.png`,
    blurb: "A generous flat for big tables, bake days, and long weekends.",
    note: "Built for a full house.",
  },
};

export interface Plan {
  id: PlanId;
  label: string;
  short: string;
  note: string;
}

export const PLANS: Record<PlanId, Plan> = {
  once: {
    id: "once",
    label: "One-Time Purchase",
    short: "One-time",
    note: "A single gather, delivered this Thursday.",
  },
  weekly: {
    id: "weekly",
    label: "Weekly Subscription",
    short: "Weekly",
    note: "Every Thursday morning. Skip or pause anytime.",
  },
  biweekly: {
    id: "biweekly",
    label: "Bi-Weekly Subscription",
    short: "Bi-weekly",
    note: "Every other Thursday. Skip or pause anytime.",
  },
};

export interface CartItem {
  key: string;
  cartonId: CartonId;
  plan: PlanId;
  qty: number;
}

export const makeCartKey = (cartonId: CartonId, plan: PlanId) =>
  `${cartonId}:${plan}`;

export const formatUSD = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export const itemUnitPrice = (item: CartItem) => CARTONS[item.cartonId].price;

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + itemUnitPrice(item) * item.qty, 0);

export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.qty, 0);
