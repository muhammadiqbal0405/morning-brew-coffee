import { MapPin, Clock, ArrowUpRight, Instagram, Mail, MessageCircle, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading, Reveal, Logo } from "@/components/coffee/Primitives";
import { navigation } from "@/components/coffee/Navbar";
import { siteConfig, getDirectionsUrl, getWhatsappUrl } from "@/config/siteConfig";
export function Location() {
  const directions = getDirectionsUrl();
  return (
    <section id="location" className="section location-section">
      <div className="container location-grid">
        <Reveal>
          <Heading eyebrow="Your favorite corner awaits">
            Find Your
            <br />
            <em>Morning Spot.</em>
          </Heading>
          <div className="location-details">
            <div className="location-detail">
              <MapPin />
              <div>
                <h3>Come for coffee. Stay for a while.</h3>
                <p>{siteConfig.address || "Alamat kedai akan segera diumumkan."}</p>
              </div>
            </div>
            <div className="location-detail">
              <Clock />
              <div>
                <h3>Opening Hours</h3>
                <p>{siteConfig.openingHours || "Jam operasional akan segera diumumkan."}</p>
              </div>
            </div>
            <div className="location-detail">
              <MessageCircle />
              <div>
                <h3>Say hello</h3>
                <p>{siteConfig.whatsappNumber || "Kontak kedai akan segera tersedia."}</p>
              </div>
            </div>
          </div>
          <div className="location-actions">
            {directions ? (
              <Button variant="brew" size="brew" asChild>
                <a href={directions} target="_blank" rel="noreferrer">
                  Get Directions <ArrowUpRight />
                </a>
              </Button>
            ) : (
              <Button variant="editorial" asChild>
                <a href="#contact">
                  Stay in touch <ArrowUpRight />
                </a>
              </Button>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          {siteConfig.mapEmbedUrl ? (
            <iframe
              className="map-frame"
              title="Lokasi MORNING BREW"
              src={siteConfig.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="map-empty">
              <div className="map-label">
                <MapPin />
                <strong>Your morning spot.</strong>
                <p>Lokasi MORNING BREW segera hadir.</p>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
export function Contact() {
  const whatsapp = getWhatsappUrl();
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal>
          <Heading eyebrow="Good conversations start here">
            Let's Have a <em>Coffee</em> Together.
          </Heading>
          <p className="body-copy">
            Ada pertanyaan, ide kolaborasi, atau sekadar ingin menyapa? Kami selalu punya waktu
            untuk percakapan yang baik.
          </p>
          {whatsapp ? (
            <Button variant="brew" size="brew" asChild>
              <a href={whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle /> Let's talk on WhatsApp <ArrowUpRight />
              </a>
            </Button>
          ) : (
            <div className="contact-unset text-xs flex justify-center items-center gap-2">
              <MessageCircle size={16} /> WhatsApp kedai segera tersedia
            </div>
          )}
          <div className="contact-links">
            {siteConfig.instagramUrl ? (
              <a
                className="contact-link"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram /> Instagram <ArrowUpRight />
              </a>
            ) : (
              <span className="contact-link contact-unset">
                <Instagram /> Instagram segera hadir
              </span>
            )}
            {siteConfig.email ? (
              <a className="contact-link" href={`mailto:${siteConfig.email}`}>
                <Mail /> {siteConfig.email}
              </a>
            ) : (
              <span className="contact-link contact-unset">
                <Mail /> Email segera tersedia
              </span>
            )}
            <a className="contact-link" href="#location">
              <MapPin /> Our location
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-tagline">Wake Up. Slow Down. Brew Better.</p>
          </div>
          <div>
            <h3>EXPLORE</h3>
            <nav className="footer-list" aria-label="Navigasi footer">
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3>STAY CONNECTED</h3>
            <div className="footer-list">
              {siteConfig.instagramUrl ? (
                <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              ) : (
                <span>Instagram segera hadir</span>
              )}
              {getWhatsappUrl() ? (
                <a href={getWhatsappUrl()} target="_blank" rel="noreferrer">
                  WhatsApp ↗
                </a>
              ) : (
                <span>WhatsApp segera tersedia</span>
              )}
              {siteConfig.email ? (
                <a href={`mailto:${siteConfig.email}`}>Email ↗</a>
              ) : (
                <span>Email segera tersedia</span>
              )}
            </div>
          </div>
          <div>
            <h3>FIND US</h3>
            <div className="footer-list">
              <span>{siteConfig.address || "Alamat segera diumumkan."}</span>
              <span>{siteConfig.openingHours || "Jam operasional segera hadir."}</span>
              <a href="#location">Find your morning spot ↗</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Made with warmth & coffee. © 2026 MORNING BREW.</p>
          <span className="flex items-center gap-2">
            <Coffee size={12} /> A little pause. A better day.
          </span>
        </div>
      </div>
    </footer>
  );
}
