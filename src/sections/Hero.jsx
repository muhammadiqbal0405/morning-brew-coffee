import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ArrowDown, Coffee, Leaf, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/morning-latte-hero.jpg";
import { Magnetic } from "@/components/coffee/Primitives";
export function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 65]);
  return (
    <>
      <section id="home" className="hero" ref={ref}>
        <motion.img
          className="hero-photo"
          src={hero}
          alt="Iced latte dengan espresso dan susu segar di bawah hangatnya cahaya pagi"
          width="1536"
          height="1024"
          fetchPriority="high"
          style={reduced ? {} : { y }}
        />
        <div className="container hero-inner">
          <motion.div
            className="hero-content"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <div className="hero-brand">MORNING BREW</div>
            <div className="eyebrow">A little coffee. A better day.</div>
            <h1>
              Your Morning,
              <br />
              Our <em>Perfect Brew.</em>
            </h1>
            <p className="hero-subtitle">
              Temukan kehangatan di setiap tegukan. Nikmati pilihan kopi terbaik yang diracik untuk
              menemani setiap cerita dan aktivitasmu.
            </p>
            <div className="hero-actions">
              <Magnetic>
                <Button variant="brew" size="brew" asChild>
                  <a href="#menu">
                    Explore Our Menu <ArrowRight />
                  </a>
                </Button>
              </Magnetic>
              <Button variant="editorial" asChild>
                <a href="#story">
                  Discover Our Story <ArrowUpRightIcon />
                </a>
              </Button>
            </div>
          </motion.div>
          <motion.div
            className="hero-note"
            animate={reduced ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            a good day starts
            <br />
            with a good coffee.
          </motion.div>
          <motion.div
            className="coffee-seal"
            animate={reduced ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <span>BREWED WITH</span>
            <Coffee />
            <span>LOVE & CARE</span>
          </motion.div>
          <div className="hero-foot">
            <span>
              <Leaf /> Carefully selected beans
            </span>
            <span>
              <Coffee /> Freshly brewed, always
            </span>
            <span>
              <Heart /> Made with warmth
            </span>
          </div>
          <a className="hero-scroll" href="#story">
            SCROLL TO SAVOR <ArrowDown size={15} />
          </a>
        </div>
      </section>
      <div className="ticker" aria-label="Wake Up. Slow Down. Brew Better.">
        <div className="ticker-inner">
          <span>WAKE UP.</span>
          <Sparkles />
          <span>SLOW DOWN.</span>
          <Sparkles />
          <span>BREW BETTER.</span>
          <Sparkles />
          <span>GOOD COFFEE, GOOD COMPANY.</span>
          <Sparkles />
          <span>YOUR DAILY DOSE OF WARMTH.</span>
          <Sparkles />
        </div>
      </div>
    </>
  );
}
function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor">
      <path d="M5 15 15 5M5 5h10v10" />
    </svg>
  );
}
