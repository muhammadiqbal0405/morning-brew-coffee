import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Primitives";
export const navigation = [
  { id: "home", label: "Home" },
  { id: "story", label: "Our Story" },
  { id: "menu", label: "Coffee Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
    );
    navigation.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className={`navbar ${scrolled || open ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Navigasi utama">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? "active" : ""}`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    className="nav-line"
                    layoutId="nav-indicator"
                    transition={{ duration: reduced ? 0 : 0.3 }}
                  />
                )}
              </a>
            ))}
          </nav>
          <Button asChild variant="brew" className="nav-cta">
            <a href="#menu">
              Find Your Coffee <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
              >
                {open ? <X /> : <Menu />}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Navigasi seluler"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              {navigation.map((item) => (
                <a
                  key={item.id}
                  className="nav-link"
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button variant="brew" asChild>
                <a href="#menu" onClick={() => setOpen(false)}>
                  Find Your Coffee <ArrowUpRight />
                </a>
              </Button>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
