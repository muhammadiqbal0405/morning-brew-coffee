import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading, Reveal } from "@/components/coffee/Primitives";
import { testimonials } from "@/data/testimonials";
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const testimonial = testimonials[index];
  if (!testimonial) return null;
  return (
    <section className="section testimonial-section" aria-label="Testimoni demonstrasi">
      <div className="container">
        <Reveal>
          <Heading eyebrow="Good coffee, good company">
            Words From Our
            <br />
            <em>Coffee Lovers.</em>
          </Heading>
          <div className="testimonial-stars" aria-label={`${testimonial.rating} dari 5 bintang`}>
            {Array.from({ length: testimonial.rating }, (_, i) => (
              <Star key={i} />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduced ? false : { opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduced ? 0 : -15 }}
              transition={{ duration: 0.25 }}
              aria-live="polite"
            >
              <blockquote className="testimonial-quote">“{testimonial.quote}”</blockquote>
              <p className="testimonial-name">{testimonial.name}</p>
              <p className="testimonial-role">{testimonial.role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="testimonial-controls">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Testimoni sebelumnya"
              title="Testimoni sebelumnya"
              onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}
            >
              <ArrowLeft />
            </Button>
            {testimonials.map((_, i) => (
              <Button
                key={i}
                variant="ghost"
                className="testimonial-dot"
                aria-label={`Testimoni ${i + 1}`}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              />
            ))}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Testimoni selanjutnya"
              title="Testimoni selanjutnya"
              onClick={() => setIndex((index + 1) % testimonials.length)}
            >
              <ArrowRight />
            </Button>
          </div>
          <p className="demo-label">Konten demonstrasi — bukan ulasan pelanggan nyata.</p>
        </Reveal>
      </div>
    </section>
  );
}
