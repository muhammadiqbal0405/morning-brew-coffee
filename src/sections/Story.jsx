import { Coffee, Leaf, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading, Reveal } from "@/components/coffee/Primitives";
import interior from "@/assets/coffee-interior.jpg";
import craft from "@/assets/barista-craft.jpg";
export function Story() {
  return (
    <section id="story" className="section">
      <div className="container story-grid">
        <Reveal className="story-visual">
          <img
            className="story-photo"
            src={interior}
            alt="Ruang kedai hangat dengan meja kayu dan cahaya alami"
            width="1200"
            height="912"
            loading="lazy"
          />
          <img
            className="story-inset"
            src={craft}
            alt="Barista menuang susu untuk membuat latte art"
            width="1200"
            height="912"
            loading="lazy"
          />
          <p className="photo-caption">A space to pause. A cup to remember.</p>
        </Reveal>
        <Reveal className="story-copy" delay={0.15}>
          <Heading eyebrow="Our story">
            More Than
            <br />
            Just <em>Coffee.</em>
          </Heading>
          <p className="body-copy">
            MORNING BREW hadir untuk menghadirkan pengalaman menikmati kopi yang lebih bermakna.
            Dari pagi yang sibuk hingga sore yang tenang, kami percaya setiap momen layak ditemani
            secangkir kopi terbaik.
          </p>
          <p className="body-copy">
            Bagi kami, kopi bukan sekadar rutinitas. Ia adalah jeda, awal percakapan, dan cara
            sederhana untuk menikmati hari. Diracik dengan hati, disajikan dengan kehangatan.
          </p>
          <div className="story-values">
            <div className="story-value">
              <Leaf />
              <div>
                <strong>Thoughtfully Sourced</strong>
                <small>Biji pilihan, rasa yang berarti.</small>
              </div>
            </div>
            <div className="story-value">
              <Coffee />
              <div>
                <strong>Crafted With Care</strong>
                <small>Perhatian di setiap seduhan.</small>
              </div>
            </div>
          </div>
          <Button variant="editorial" asChild>
            <a href="#signature">
              Get to Know Our Brew <ArrowRight />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
