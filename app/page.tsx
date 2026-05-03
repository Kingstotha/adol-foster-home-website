import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteLogo } from "@/components/site-logo";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  businessInfo,
  heroHighlights,
  aboutValues,
  whyChooseCards,
  serviceCards,
  galleryImages,
  navigationLinks,
  missionValues,
  getStartedSteps,
  faqItems,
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
            {heroHighlights.map((item) => (
              <div key={item.title} className="highlight-card">
                <div className="highlight-icon" aria-hidden="true">
                  {item.icon}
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
              <div className="stat-label">Always Someone Here</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Focused on Comfort</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <div className="stat-item">
              <div className="stat-number">Tampa</div>
              <div className="stat-label">Right Here in Florida</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={3}>
            <div className="stat-item">
              <div className="stat-number">Family</div>
              <div className="stat-label">Not a Facility</div>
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
                    src="/photos/living-kitchen-view.jpg"
                    alt="Open living area with kitchen counter, couch, and TV at ADOL GROUP SERVICES PARTNERS"
                    width={800}
                    height={600}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="about-image-accent">
                  <Image
                    src="/photos/dining-area.jpg"
                    alt="Dining area with round table and chairs"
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
                  title="This Is More Than a Care Home"
                  description="It is a place where people feel comfortable, cared for, and at home."
                />
                <div className="about-content">
                  <p>
                    {businessInfo.name} is a small adult foster home in Tampa
                    where residents receive personal attention in a calm and
                    caring setting. We help with everyday needs such as meals,
                    medication, and personal care, but what matters most to us
                    is how we care for people. We believe kindness, patience,
                    and genuine connection should be part of daily life.
                  </p>
                  <p>
                    We keep the home small so each resident can receive the
                    time, support, and attention they deserve. That also helps
                    create a warm and peaceful environment that feels like home.
                    From the living room to the kitchen, everything is meant to
                    feel comfortable, familiar, and welcoming.
                  </p>
                  <p>
                    Families trust us because we care for their loved ones with
                    compassion, respect, and sincerity every day.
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

      {/* ===== MISSION & VALUES ===== */}
      <section className="mission" id="mission">
        <div className="mission-inner container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Stand For"
              title="The Things That Matter Most to Us"
              description=""
              align="center"
            />
          </ScrollReveal>
          <div className="mission-strip">
            {missionValues.map((val, i) => (
              <ScrollReveal key={val.label} delay={i + 1}>
                <div className="mission-pill">
                  <span className="mission-pill-icon" aria-hidden="true">
                    {val.icon}
                  </span>
                  <span className="mission-pill-label">{val.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={2}>
            <p className="mission-statement">
              We created this home with the belief that every person deserves
              to be treated with dignity, kindness, and respect. These values
              guide the way we care for people each day and shape the kind of
              home we want this to be.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner">
        <ScrollReveal>
          <div className="cta-banner-inner">
            <h2>Looking for the Right Place for Your Loved One?</h2>
            <p>
              We would be glad to speak with you. Whether you have questions,
              want to schedule a visit, or simply want to learn more, we are
              here to help.
            </p>
            <div className="cta-buttons">
              <a href={businessInfo.phoneHref} className="button button-gold">
                Call {businessInfo.phoneDisplay}
              </a>
              <a
                href="#contact"
                className="button button-outline"
                style={{
                  borderColor: "rgba(255,255,255,.3)",
                  color: "#fff",
                }}
              >
                Send a Message
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ===== SERVICES ===== */}
      {/* REPLACE WITH FINAL SERVICES — Update the serviceCards array
          in lib/site-content.ts when the client confirms final service
          details and descriptions. */}
      <section className="services" id="services">
        <div className="services-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Help With"
              title="Everyday Support You Can Count On"
              description="Here are some of the ways we help support residents each day."
              align="center"
            />
          </ScrollReveal>

          <div className="services-grid">
            {serviceCards.map((card, i) => (
              <ScrollReveal key={card.title} delay={(i % 3) + 1}>
                <div className="service-card">
                  <div className="service-card-icon" aria-hidden="true">
                    {card.icon}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY FAMILIES CHOOSE US ===== */}
      <section className="why-us" id="why-us">
        <div className="why-us-inner container">
          <div className="why-us-layout">
            <ScrollReveal>
              <div className="why-us-text">
                <SectionHeading
                  eyebrow="Why Families Choose Us"
                  title="Because It Truly Feels Different Here"
                  description="Families often notice right away that this is a place built on care, comfort, and genuine attention."
                />
                <a href="#contact" className="button button-solid">
                  Get in Touch
                </a>
              </div>
            </ScrollReveal>
            <div className="why-us-grid">
              {whyChooseCards.map((card, i) => (
                <ScrollReveal key={card.title} delay={(i % 3) + 1}>
                  <div className="why-us-card">
                    <span className="why-us-card-icon" aria-hidden="true">
                      {card.icon}
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOME HIGHLIGHTS ===== */}
      <section className="people-strip">
        <div className="people-strip-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Inside the Home"
              title="A Place That Feels Lived-In"
              description="Real rooms, real spaces — not a stock photo in sight."
              align="center"
            />
          </ScrollReveal>

          <div className="people-grid">
            <ScrollReveal delay={1}>
              <div className="people-card">
                <Image
                  src="/photos/kitchen.jpg"
                  alt="Full kitchen with white cabinets and 'Let all that you do be done in love' sign"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>The Kitchen</h3>
                  <p>Where home-cooked meals happen every day</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="people-card">
                <Image
                  src="/photos/bedroom-shared.jpg"
                  alt="Semi-private bedroom with two beds and nightstands"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>The Bedrooms</h3>
                  <p>Comfortable and set up for a good night&rsquo;s rest</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <div className="people-card">
                <Image
                  src="/photos/laundry.jpg"
                  alt="Washer and dryer setup in the home"
                  width={600}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="people-card-overlay">
                  <h3>Laundry On-Site</h3>
                  <p>Full washer and dryer right in the home</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      {/* REPLACE WITH REAL CLIENT PHOTOS — Swap all Unsplash URLs in
          the galleryImages array (lib/site-content.ts) with actual
          interior, exterior, dining, and bedroom photos of the home. */}
      <section className="gallery" id="gallery">
        <div className="gallery-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Take a Look"
              title="See What the Home Looks Like"
              description="Here's a peek at the kind of spaces our residents enjoy every day."
              align="center"
            />
          </ScrollReveal>

          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={img.title} delay={(i % 2) + 1}>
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
          {/* Gallery note removed — using real photos now */}
        </div>
      </section>

      {/* ===== HOW TO GET STARTED ===== */}
      <section className="get-started" id="get-started">
        <div className="get-started-inner container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Ready to Learn More?"
              title="Here&rsquo;s How to Get Started"
              description="Getting started is simple, and we are here to help at every step."
              align="center"
            />
          </ScrollReveal>

          <div className="steps-grid">
            {getStartedSteps.map((item, i) => (
              <ScrollReveal key={item.title} delay={i + 1}>
                <div className="step-card">
                  <div className="step-number" aria-hidden="true">
                    {item.step}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={4}>
            <div className="steps-cta">
              <a href={businessInfo.phoneHref} className="button button-solid">
                Call Us Today
              </a>
              <a href="#contact" className="button button-outline">
                Send a Message
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="faq" id="faq">
        <div className="faq-inner container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Questions?"
              title="Things People Usually Ask"
              description="Here are some of the most common questions we get from families."
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <FaqAccordion items={faqItems} />
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="contact" id="contact">
        <div className="contact-inner">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Get in Touch"
              title="We&rsquo;d Love to Hear From You"
              description="Call, email, or fill out the form — whatever's easiest. We'll get back to you."
            />
          </ScrollReveal>

          <div className="contact-grid">
            <ScrollReveal>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">
                    📞
                  </div>
                  <div className="contact-item-text">
                    <h3>Phone</h3>
                    <a href={businessInfo.phoneHref}>
                      {businessInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">
                    ✉️
                  </div>
                  <div className="contact-item-text">
                    <h3>Email</h3>
                    <a href={businessInfo.emailHref}>{businessInfo.email}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">
                    📍
                  </div>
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
                  <div className="contact-icon" aria-hidden="true">
                    🕐
                  </div>
                  <div className="contact-item-text">
                    <h3>Visiting Hours</h3>
                    <a href={businessInfo.visitingHoursHref}>
                      {businessInfo.visitingHours}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" aria-hidden="true">
                    🌐
                  </div>
                  <div className="contact-item-text">
                    <h3>Language</h3>
                    <p>{businessInfo.language}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              {/* EmailJS integration: Set NEXT_PUBLIC_EMAILJS_SERVICE_ID,
                  NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and
                  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY when live form delivery
                  is ready. */}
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
              eyebrow="Where We Are"
              title="Come Visit Us in Tampa"
              description="We're in a quiet neighborhood — easy to find, easy to get to."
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
                A caring adult foster home in Tampa, Florida. We keep things
                small so every resident gets the attention they deserve.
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
                <a href={businessInfo.phoneHref}>
                  {businessInfo.phoneDisplay}
                </a>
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
              &copy; {new Date().getFullYear()} {businessInfo.name}. All rights
              reserved.
            </p>
            <p className="footer-credit">
              Built by{" "}
              <a
                href="https://github.com/Kingstotha"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kingsley John
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
