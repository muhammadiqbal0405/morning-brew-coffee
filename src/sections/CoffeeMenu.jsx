import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Coffee, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading, Reveal, ProductCard } from "@/components/coffee/Primitives";
import { categories, filterProducts, signatureProducts } from "@/data/products";
export function CoffeeMenu({ onSelect }) {
  const [category, setCategory] = useState("All Coffee");
  const reduced = useReducedMotion();
  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <Heading eyebrow="The coffee menu">
              Find Your <em>Daily Brew.</em>
            </Heading>
          </div>
          <p className="body-copy">
            Dari klasik favorit hingga rasa baru yang bikin penasaran. Ada satu untuk setiap
            mood-mu.
          </p>
        </Reveal>
        <div className="category-tabs" role="group" aria-label="Kategori menu">
          {categories.map((item) => (
            <Button
              key={item}
              variant="category"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            className="product-grid"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={{ duration: 0.22 }}
          >
            {filterProducts(category).map((product) => (
              <ProductCard key={product.id} product={product} onSelect={onSelect} />
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="menu-footnote">
          <Coffee /> Your next favorite is just a sip away.
        </p>
      </div>
    </section>
  );
}
export function SignatureCoffee({ onSelect }) {
  return (
    <section id="signature" className="section">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <Heading eyebrow="Made to be remembered">
              Our <em>Signature</em> Selection.
            </Heading>
          </div>
          <p className="body-copy">
            Bukan sekadar kopi. Tiga racikan khas dengan karakter dan ceritanya sendiri.
          </p>
        </Reveal>
        <div className="signature-grid">
          {signatureProducts.map((product, index) => (
            <Reveal key={product.id} className="signature-item" delay={index * 0.1}>
              <Button
                variant="ghost"
                className="signature-image"
                onClick={() => onSelect(product)}
                aria-label={`Kenali ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  width="384"
                  height="512"
                  loading="lazy"
                />
              </Button>
              <div className="signature-label">
                <span className="signature-number">0{index + 1}</span>
                <h3>{product.name}</h3>
              </div>
              <p>{product.description}</p>
              <Button variant="editorial" onClick={() => onSelect(product)}>
                Discover the flavor <ArrowUpRight />
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
