import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { ProductModal } from "./Primitives";
import { Hero } from "@/sections/Hero";
import { Story } from "@/sections/Story";
import { CoffeeMenu, SignatureCoffee } from "@/sections/CoffeeMenu";
import { Gallery } from "@/sections/Gallery";
import { Testimonials } from "@/sections/Testimonials";
import { Location, Contact, Footer } from "@/sections/Visit";
export default function CoffeeWebsite() {
  const [selected, setSelected] = useState(null);
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <Navbar />
        <main>
          <Hero />
          <Story />
          <CoffeeMenu onSelect={setSelected} />
          <SignatureCoffee onSelect={setSelected} />
          <Gallery />
          <Testimonials />
          <Location />
          <Contact />
        </main>
        <Footer />
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      </div>
    </MotionConfig>
  );
}
