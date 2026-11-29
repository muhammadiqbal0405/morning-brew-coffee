import { useState } from "react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Heading, Reveal } from "@/components/coffee/Primitives";
import interior from "@/assets/coffee-interior.jpg";
import craft from "@/assets/barista-craft.jpg";
import coffee from "@/assets/morning-latte-hero.jpg";
import pastry from "@/assets/butter-croissant.jpg";
import workspace from "@/assets/coffee-working-moment.jpg";
import brewing from "@/assets/pour-over-moment.jpg";
const photos = [
  {
    src: interior,
    alt: "Sudut kedai yang hangat untuk jeda dan cerita",
    title: "A place to slow down.",
  },
  { src: craft, alt: "Proses meracik latte art oleh barista", title: "Crafted, never rushed." },
  {
    src: pastry,
    alt: "Butter croissant keemasan pendamping kopi",
    title: "Little bites of happiness.",
  },
  {
    src: coffee,
    alt: "Iced latte dengan cahaya pagi yang hangat",
    title: "Morning light, perfect brew.",
  },
  {
    src: workspace,
    alt: "Menikmati kopi dan pastry sambil bekerja di dekat jendela",
    title: "Room for your next idea.",
  },
  {
    src: brewing,
    alt: "Proses menyeduh kopi dengan teknik pour over",
    title: "One slow pour at a time.",
  },
];
export function Gallery() {
  const [selected, setSelected] = useState(null);
  const photo = selected === null ? null : photos[selected];
  const next = (delta) =>
    setSelected((current) =>
      current === null ? 0 : (current + delta + photos.length) % photos.length,
    );
  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <Heading eyebrow="Moments, brewed slowly">
              A Little Moment at
              <br />
              <em>MORNING BREW.</em>
            </Heading>
          </div>
          <p className="body-copy">
            Cahaya pagi, aroma kopi, dan percakapan kecil. Hal-hal sederhana yang membuat hari
            terasa istimewa.
          </p>
        </Reveal>
        <Reveal className="gallery-grid">
          {photos.map((image, index) => (
            <Button
              key={image.src}
              variant="ghost"
              className="gallery-image"
              onClick={() => setSelected(index)}
              aria-label={`Perbesar foto: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} width="1200" height="912" loading="lazy" />
              <Expand className="gallery-expand" />
            </Button>
          ))}
        </Reveal>
        <p className="gallery-caption">Collect moments, not just coffee cups.</p>
      </div>
      <Dialog
        open={photo !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="lightbox-dialog"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") next(1);
            if (event.key === "ArrowLeft") next(-1);
          }}
        >
          {photo && (
            <>
              <img className="lightbox-image" src={photo.src} alt={photo.alt} />
              <div className="lightbox-caption">
                <DialogTitle>{photo.title}</DialogTitle>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Foto sebelumnya"
                    title="Foto sebelumnya"
                    onClick={() => next(-1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Foto selanjutnya"
                    title="Foto selanjutnya"
                    onClick={() => next(1)}
                  >
                    <ArrowRight />
                  </Button>
                </div>
              </div>
              <DialogDescription className="sr-only">{photo.alt}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
