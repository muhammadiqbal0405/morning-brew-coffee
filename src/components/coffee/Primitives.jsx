import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { formatPrice } from "@/data/products";

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="MORNING BREW — Home">
      <svg
        className="logo-mark"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M9 21h20v6c0 7-20 7-20 0v-6ZM29 22h3c6 0 5 8-3 8M7 34h25M13 17c-4-4 4-5 0-9M20 17c-4-4 4-5 0-9M26 17c-4-4 4-5 0-9" />
        <path d="M5 12 2 10M34 12l3-2M6 5l3 2M32 5l-3 2" />
      </svg>
      <span className="logo-type">
        MORNING BREW<small>SPECIALTY COFFEE & GOOD MOMENTS</small>
      </span>
    </a>
  );
}
export function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Heading({ eyebrow, children }) {
  return (
    <>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="section-title">{children}</h2>
    </>
  );
}
export function Magnetic({ children }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 20 });
  const springY = useSpring(y, { stiffness: 220, damping: 20 });
  const move = (event) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.12);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
  };
  return (
    <motion.div
      className="magnetic-wrap"
      style={{ x: springX, y: springY }}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
export function ProductCard({ product, onSelect }) {
  return (
    <article className="product-card">
      <Button
        variant="ghost"
        className="product-image-button"
        aria-label={`Lihat ${product.name}`}
        onClick={() => onSelect(product)}
      >
        <img src={product.image} alt={product.name} width="384" height="512" loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </Button>
      <div className="product-meta">
        <h3>{product.name}</h3>
      </div>
      <div className="product-category">{product.category}</div>
      <p className="product-description">{product.description}</p>
      <div className="product-bottom">
        <span className="product-price">{formatPrice(product.price)}</span>
        <Button
          variant="ghost"
          size="icon"
          className="product-detail-button"
          aria-label={`Detail ${product.name}`}
          title={`Detail ${product.name}`}
          onClick={() => onSelect(product)}
        >
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M4 16 16 4M4 4h12v12" />
          </svg>
        </Button>
      </div>
    </article>
  );
}
export function ProductModal({ product, onClose }) {
  return (
    <Dialog
      open={Boolean(product)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="product-dialog">
        {product && (
          <>
            <img src={product.image} alt={product.name} width="384" height="512" />
            <div className="product-dialog-copy">
              <span className="product-category">{product.category}</span>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription className="body-copy">{product.description}</DialogDescription>
              <p className="dialog-price">{formatPrice(product.price)}</p>
              <div className="dialog-notes">
                <span className="flex items-center gap-2 mb-2">
                  <Coffee size={14} /> Diracik dengan hati
                </span>
                {product.notes}
                <p className="mt-3">
                  Mengandung{" "}
                  {product.category === "Pastries"
                    ? "gandum dan susu"
                    : product.id === "cold-brew"
                      ? "kafein"
                      : "susu"}
                  . Tanyakan kepada barista untuk kebutuhan alergi.
                </p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
