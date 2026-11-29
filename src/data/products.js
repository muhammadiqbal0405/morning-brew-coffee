import latte from "@/assets/morning-latte.jpg";
import sugar from "@/assets/brown-sugar.jpg";
import caramel from "@/assets/caramel-macchiato.jpg";
import spanish from "@/assets/spanish-latte.jpg";
import cold from "@/assets/cold-brew.jpg";
import matcha from "@/assets/matcha-cloud.jpg";
import chocolate from "@/assets/chocolate-cream.jpg";
import croissant from "@/assets/butter-croissant.jpg";
export const categories = [
  "All Coffee",
  "Espresso Based",
  "Signature Coffee",
  "Non Coffee",
  "Pastries",
];
export const products = [
  {
    id: "morning-latte",
    name: "Morning Latte",
    price: 25000,
    category: "Espresso Based",
    image: latte,
    description: "Espresso yang bold bertemu susu yang lembut. Klasik, selalu pas.",
    notes: "Espresso • susu segar • microfoam",
    tag: "Daily favorite",
  },
  {
    id: "brown-sugar",
    name: "Brown Sugar Coffee",
    price: 28000,
    category: "Signature Coffee",
    image: sugar,
    description: "Manis alami gula aren, espresso, dan susu. Hangat dalam setiap rasa.",
    notes: "Espresso • gula aren • susu segar",
    tag: "Signature",
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    price: 30000,
    category: "Espresso Based",
    image: caramel,
    description: "Lapisan espresso dan susu dengan sentuhan karamel yang manis.",
    notes: "Espresso • karamel • susu segar",
  },
  {
    id: "spanish-latte",
    name: "Spanish Latte",
    price: 28000,
    category: "Signature Coffee",
    image: spanish,
    description: "Creamy, sedikit manis, dan begitu sulit untuk tidak jatuh cinta.",
    notes: "Espresso • susu kental manis • susu segar",
  },
  {
    id: "cold-brew",
    name: "Vanilla Cold Brew",
    price: 27000,
    category: "Signature Coffee",
    image: cold,
    description: "Kopi seduh dingin yang smooth dengan aroma vanilla yang ringan.",
    notes: "Cold brew • vanilla • es batu",
  },
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    price: 29000,
    category: "Non Coffee",
    image: matcha,
    description: "Matcha yang earthy dengan lapisan foam selembut awan.",
    notes: "Matcha • susu segar • cream foam",
  },
  {
    id: "chocolate-cream",
    name: "Chocolate Cream",
    price: 26000,
    category: "Non Coffee",
    image: chocolate,
    description: "Cokelat yang rich, susu lembut, dan cream untuk hari yang lebih manis.",
    notes: "Cokelat • susu segar • whipped cream",
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    price: 22000,
    category: "Pastries",
    image: croissant,
    description: "Renyah di luar, lembut di dalam. Teman sempurna secangkir kopi.",
    notes: "Tepung gandum • mentega • susu",
  },
];
export const filterProducts = (category) =>
  category === "All Coffee"
    ? products
    : products.filter((product) => product.category === category);
export const formatPrice = (price) => `Rp${new Intl.NumberFormat("id-ID").format(price)}`;
export const signatureProducts = products.filter(
  (product) => product.category === "Signature Coffee",
);
