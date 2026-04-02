import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteLogo } from "@/components/site-logo";
import {
  businessInfo,
  heroHighlights,
  aboutValues,
  whyChooseCards,
  serviceCards,
  galleryImages,
  navigationLinks,
} from "@/lib/site-content";

export default function Home() {
  return (
    <>
      <Navigation />

      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <Image
            src="https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?auto=format&fit=crop&w=1920&q=80"
            alt="Caregiver warmly holding the hand of an elderly resident"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">Tampa, Florida</p>
            <h1>A Warm Place to Call Home</h1>
            <p className="hero-sub">
              We treat every resident like family. A small, caring home
              where your loved one can feel safe, comfortable, and truly at ease.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="button button-gold">
                Contact Us
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-white"
              >
                Get Directions
              </a>
            </div>
          </div>

          <div className="hero-highlights">
            {heroHighlights.map((item, i) => (
              <div key={item.title} className="highlight-card">
                <div className="highlight-icon" aria-hidden="true">
                  {["🏠", "🤝", "🌿"][i]}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STAT BANNER ===== */}
      <section className="stat-banner">
        <div className="stat-banner-inner">
          <ScrollReveal>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Around-the-Clock Care</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Dedicated to Comfort</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <div className="stat-item">
              <div className="stat-number">Tampa</div>
              <div className="stat-label">Florida Based</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={3}>
            <div className="stat-item">
              <div className="stat-number">Family</div>
              <div className="stat-label">Home-Like Setting</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="about" id="about">
        <div className="about-inner">
          <div className="about-layout">
            <ScrollReveal>
              <div className="about-image-block">
                <div className="about-image-main">
                  <Image
                    src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80"
                    alt="Caregiver spending quality time with a resident in a cozy living space"
                    width={800}
                    height={600}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="about-image-accent">
                  <Image
                    src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=400&q=80"
                    alt="Warm, tidy kitchen ready for shared meals"
                    width={400}
                    height={400}
                    sizes="180px"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div>
                <SectionHeading
                  eyebrow="About Us"
                  title="Built Around Comfort &amp; Care"
                  description="We believe every resident deserves a place that feels like home."
                />
                <div className="about-content">
                  <p>
                    At {businessInfo.name}, we provide a safe, comfortable, and
                    home-like living environment for adults who need daily support
                    and personal care. Our goal is simple: to offer a place where
                    residents feel valued, respected, and genuinely at ease.
                  </p>
                  <p>
                    Founded by <strong>Pst. Henry Oloruntobo</strong>, our home is guided
                    by the belief that quality care starts with kindness, patience,
                    and attention to the small things that make each day better.
                    From shared meals to quiet moments of rest, every part of
                    daily life here is shaped by warmth and dignity.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="about-values">
            {aboutValues.map((value, i) => (
              <ScrollReveal key={value.title} delay={i + 1}>
                <div className="value-card">
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner">
        <ScrollReveal>
          <div className="cta-banner-inner">
            <h2>Every Resident Deserves to Feel at Home</h2>
            <p>
              We welcome you to visit, ask questions, or simply learn more about
              how we can provide a comfortable, caring environment for your loved one.
            </p>
            <div className="cta-buttons">
              <a href={businessInfo.phoneHref} className="button button-gold">
                Call {businessInfo.phoneDisplay}
              </a>
              <a href="#contact" className="button button-outline" style={{ borderColor: "rgba(255,255,255,.3)", color: "#fff" }}>
                Send a Message
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ===== WHY CHOOSE US / SERVICES ===== */}
      <section className="services" id="services">
        <div className="services-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Thoughtful Support, Every Day"
              description="Our services are designed to keep daily life steady, comfortable, and full of care."
              align="center"
            />
          </ScrollReveal>

          <div className="services-grid">
            {serviceCards.map((card, i) => (
              <ScrollReveal key={card.title} delay={(i % 3) + 1}>
                <div className="service-card">
                  <div className="service-card-icon" aria-hidden="true">
                    {getServiceIcon(card.title)}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="why-cards">
            {whyChooseCards.map((card, i) => (
              <ScrollReveal key={card.title} delay={i + 1}>
                <div className="why-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PEOPLE / CARE TEAM ===== */}
      <section className="people-strip">
        <div className="people-strip-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Care"
              title="Compassion in Every Moment"
              description="We take pride in creating genuine connections and providing attentive, respectful support."
              align="center"
            />
          </ScrollReveal>

          <div className="people-grid">
            <ScrollReveal delay={1}>
              <div className="people-card">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
                  alt="Smiling caregiver in a warm residential setting"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>Dedicated Caregivers</h3>
                  <p>Compassionate, trained support staff</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="people-card">
                <Image
                  src="https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=600&q=80"
                  alt="Caregiver assisting a resident with a warm smile"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>Personal Attention</h3>
                  <p>Care centered on each individual</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <div className="people-card">
                <Image
                  src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80"
                  alt="Elderly person enjoying a peaceful moment in a comfortable home"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>Comfortable Living</h3>
                  <p>A true home-like experience</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="gallery" id="gallery">
        <div className="gallery-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Home"
              title="A Look Inside"
              description="Welcoming spaces designed for comfort, rest, and everyday living."
              align="center"
            />
          </ScrollReveal>

          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={img.title} delay={(i % 2) + 1}>
                {/* TODO: Replace Unsplash stock photos with real client photos */}
                <div className={`gallery-card ${img.layoutClass}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="gallery-caption">
                    <h3>{img.title}</h3>
                    <p>{img.caption}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="contact" id="contact">
        <div className="contact-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Contact"
              title="We&rsquo;d Love to Hear From You"
              description="Reach out anytime — we're here to answer questions, schedule visits, or simply chat."
            />
          </ScrollReveal>

          <div className="contact-grid">
            <ScrollReveal>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">📞</div>
                  <div className="contact-item-text">
                    <h3>Phone</h3>
                    <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">✉️</div>
                  <div className="contact-item-text">
                    <h3>Email</h3>
                    <a href={businessInfo.emailHref}>{businessInfo.email}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">📍</div>
                  <div className="contact-item-text">
                    <h3>Address</h3>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {businessInfo.address}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">🕐</div>
                  <div className="contact-item-text">
                    <h3>Visiting Hours</h3>
                    <a href={businessInfo.visitingHoursHref}>
                      {businessInfo.visitingHours}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">🌐</div>
                  <div className="contact-item-text">
                    <h3>Language</h3>
                    <p>{businessInfo.language}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              {/* EmailJS integration: Add your service ID, template ID, and public key when ready */}
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="map" id="location">
        <div className="map-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Location"
              title="Find Us in Tampa"
              description="Conveniently located in Tampa, Florida — stop by for a visit anytime."
              align="center"
            />
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <div className="map-frame">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3525.1!2d-82.4147!3d27.9748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDU4JzI5LjMiTiA4MsKwMjQnNTMuMCJX!5e0!3m2!1sen!2sus!4v1700000000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing location of ${businessInfo.name} at ${businessInfo.address}`}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-brand">
                <SiteLogo width={40} height={40} />
                <span className="footer-brand-name">{businessInfo.name}</span>
              </div>
              <p className="footer-desc">
                {businessInfo.description}. Providing a safe, comfortable, and
                home-like living environment in Tampa, Florida.
              </p>
            </div>

            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Contact Info</h4>
              <div className="footer-contact-item">
                <span>📞</span>
                <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a>
              </div>
              <div className="footer-contact-item">
                <span>✉️</span>
                <a href={businessInfo.emailHref}>{businessInfo.email}</a>
              </div>
              <div className="footer-contact-item">
                <span>📍</span>
                <span>{businessInfo.address}</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
            </p>
            <p className="footer-credit">
              Built by{" "}
              <a href="https://github.com/Kingstotha" target="_blank" rel="noopener noreferrer">
                Kingsley John
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

/** Simple icon mapping for service cards */
function getServiceIcon(title: string): string {
  const icons: Record<string, string> = {
    "24/7 supervision & support": "🛡️",
    "Personal care assistance": "🤝",
    "Medication management": "💊",
    "Meals & nutrition": "🍽️",
    "Private/semi-private rooms": "🛏️",
    "Transportation assistance": "🚗",
  };
  return icons[title] ?? "✦";
}
