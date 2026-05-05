import { ContactForm } from "@/components/contact-form";
import { GallerySection } from "@/components/gallery-section";
import { SectionHeading } from "@/components/section-heading";
import { SiteLogo } from "@/components/site-logo";
import {
  aboutValues,
  faqItems,
  gallery,
  heroHighlights,
  locations,
  navigationLinks,
  organization,
  serviceCards,
} from "@/lib/site-content";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-shell topbar">
          <a className="brand-link" href="#home" aria-label={organization.brand}>
            <SiteLogo className="brand-logo" />
            <span className="brand-text">
              <strong>{organization.brand}</strong>
              <span>Two foster homes in the Tampa Bay area</span>
            </span>
          </a>

          <nav aria-label="Primary" className="site-nav">
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="header-call" href={organization.phoneHref}>
            {organization.phoneDisplay}
          </a>
        </div>
      </header>

      <main>
        <section className="section hero" id="home">
          <div className="site-shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                {organization.brand} &middot; A part of {organization.legalName}
              </p>
              <h1>
                Two Caring Foster Home Locations in the Tampa Bay Area
              </h1>
              <p className="lead">
                ADOL FOSTER HOME in Tampa and GOOD SEED FOSTER HOME in Brandon
                are warm, home-like residences offering the same trusted standard
                of care under {organization.legalName}.
              </p>

              <div className="hero-actions">
                <a className="button button-solid" href="#locations">
                  View Our Locations
                </a>
                <a className="button button-outline" href="#contact">
                  Contact Us
                </a>
                <a
                  className="button button-ghost"
                  href="#maps"
                >
                  Maps & Directions
                </a>
              </div>

              <ul className="hero-highlights">
                {heroHighlights.map((highlight) => (
                  <li key={highlight.title}>
                    <strong>{highlight.title}</strong>
                    <span>{highlight.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="hero-panel">
              <p className="panel-label">Caring residential settings</p>
              <h2>Two homes, one standard of care.</h2>
              <p>
                Both locations are part of {organization.brand}, with the same
                phone, email, and commitment to comfort, dignity, and quality
                service.
              </p>

              <div className="logo-crest">
                <SiteLogo className="hero-logo" />
              </div>

              <div className="hero-details">
                {locations.map((location) => (
                  <div className="info-pill" key={location.id}>
                    <span>{location.name}</span>
                    <strong>
                      {location.city}, {location.region}
                    </strong>
                  </div>
                ))}
                <div className="info-pill">
                  <span>Call</span>
                  <strong>{organization.phoneDisplay}</strong>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Two-location overview, placed near the top so families immediately see both homes. */}
        <section className="section section-alt" id="locations">
          <div className="site-shell">
            <SectionHeading
              eyebrow="Our Locations"
              title="Two foster homes, both part of Adol Group Services LLC."
              description="The same warm care, attentive support, and home-like comfort at every location."
              align="center"
            />

            <div className="locations-grid">
              {locations.map((location) => (
                <article className="location-card" key={location.id}>
                  <header>
                    <p className="card-eyebrow">
                      {location.city}, {location.region}
                    </p>
                    <h3>{location.name}</h3>
                    {location.subsidiaryNote ? (
                      <p className="card-note">{location.subsidiaryNote}</p>
                    ) : null}
                  </header>

                  <p className="card-body">{location.shortDescription}</p>

                  <address>{location.address}</address>

                  <div className="card-actions">
                    <a
                      className="button button-solid"
                      href={location.directionsHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get Directions
                    </a>
                    <a
                      className="button button-outline"
                      href="#contact"
                    >
                      Ask About This Location
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="site-shell about-layout">
            <div>
              <SectionHeading
                eyebrow="About"
                title="A small, caring organization with two home-like locations."
                description={`${organization.brand} operates two adult foster homes in the Tampa Bay area. Both are designed to feel welcoming and personal, not institutional.`}
              />

              <div className="body-copy">
                <p>
                  ADOL FOSTER HOME in Tampa and GOOD SEED FOSTER HOME in Brandon
                  are both part of {organization.legalName}. GOOD SEED FOSTER
                  HOME operates as a subsidiary of the same organization, which
                  means families work with one team across both homes.
                </p>
                <p>
                  Each home is intentionally small so daily life can feel calm
                  and personal. Residents are welcomed into a setting shaped
                  around respect, steady routines, and warm shared spaces.
                </p>
                <p>
                  From quiet rest to shared meals and patient daily support, the
                  goal is simple: a place where residents feel known, comfortable,
                  and cared for with dignity.
                </p>
              </div>
            </div>

            <aside className="about-panel">
              <p className="panel-label">What guides us</p>
              <ul className="value-list">
                {aboutValues.map((value) => (
                  <li key={value.title}>
                    <strong>{value.title}</strong>
                    <span>{value.description}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section section-alt" id="services">
          <div className="site-shell">
            <SectionHeading
              eyebrow="Services"
              title="The same services at both locations."
              description="Whether a resident lives in Tampa or Brandon, both homes are committed to the same standard of care and quality service."
              align="center"
            />

            <div className="services-grid">
              {serviceCards.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <span className="card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="site-shell">
            <SectionHeading
              eyebrow="Photo Gallery"
              title="Photos from each home."
              description="Browse photos from ADOL FOSTER HOME in Tampa and GOOD SEED FOSTER HOME in Brandon."
              align="center"
            />

            {/* Gallery photos are grouped by location in lib/site-content.ts.
                Drop any future client-approved photos into:
                  /public/images/adol-foster-home/
                  /public/images/good-seed-foster-home/
                and update the gallery entries to use those local paths. */}
            <GallerySection locations={locations} gallery={gallery} />
          </div>
        </section>

        <section className="section section-alt" id="maps">
          <div className="site-shell">
            <SectionHeading
              eyebrow="Maps & Directions"
              title="Easy to find in Tampa and Brandon."
              description="Open turn-by-turn directions to either home, or use the embedded maps below."
              align="center"
            />

            <div className="maps-grid">
              {locations.map((location) => (
                <article className="map-card" key={location.id}>
                  <header>
                    <p className="card-eyebrow">
                      {location.city}, {location.region}
                    </p>
                    <h3>{location.name}</h3>
                    <address>{location.address}</address>
                  </header>

                  <div className="map-frame-wrap">
                    <iframe
                      className="map-frame"
                      src={location.mapsEmbedSrc}
                      title={`Map to ${location.name}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <a
                    className="button button-solid"
                    href={location.directionsHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get Directions
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="site-shell contact-layout">
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Reach out to ask questions or schedule a visit."
                description="Both locations share the same phone and email. Tell us which home you're interested in and we'll be glad to help."
              />

              <div className="contact-grid">
                <a className="contact-card" href={organization.phoneHref}>
                  <span className="contact-label">Phone</span>
                  <strong>{organization.phoneDisplay}</strong>
                  <p>Tap to call directly with any questions.</p>
                </a>
                <a className="contact-card" href={organization.emailHref}>
                  <span className="contact-label">Email</span>
                  <strong>{organization.email}</strong>
                  <p>Tap to send an email for general inquiries.</p>
                </a>
                {locations.map((location) => (
                  <a
                    className="contact-card"
                    key={location.id}
                    href={location.directionsHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="contact-label">
                      {location.name} &middot; {location.city}
                    </span>
                    <strong>{location.address}</strong>
                    <p>Open turn-by-turn directions in Google Maps.</p>
                  </a>
                ))}
              </div>
            </div>

            <aside className="form-panel">
              <p className="panel-label">Send a message</p>
              <h3>Tell us about your needs</h3>
              <p>
                Choose the location you&rsquo;re interested in below. If you
                aren&rsquo;t sure yet, that&rsquo;s fine too.
              </p>
              <ContactForm locations={locations} />
            </aside>
          </div>
        </section>

        <section className="section section-alt" id="faq">
          <div className="site-shell">
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions about our homes."
              description="A few quick answers families often ask about our two locations."
              align="center"
            />

            <div className="faq-grid">
              {faqItems.map((item) => (
                <article className="faq-card" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-layout">
          <div className="footer-brand">
            <SiteLogo className="footer-logo" />
            <strong>{organization.brand}</strong>
            <p>
              A part of {organization.legalName}. Two foster home locations in
              the Tampa Bay area, with the same trusted standard of care.
            </p>
          </div>

          <div className="footer-locations">
            {locations.map((location) => (
              <div className="footer-location" key={location.id}>
                <strong>{location.name}</strong>
                <span>{location.address.split(",")[0]}</span>
                <span>
                  {location.address
                    .split(",")
                    .slice(1)
                    .join(",")
                    .trim()}
                </span>
                {location.subsidiaryNote ? (
                  <span className="footer-note">{location.subsidiaryNote}</span>
                ) : null}
                <a
                  href={location.directionsHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions
                </a>
              </div>
            ))}
          </div>

          <div className="footer-contact">
            <strong>Shared contact</strong>
            <a href={organization.phoneHref}>
              Phone: {organization.phoneDisplay}
            </a>
            <a href={organization.emailHref}>Email: {organization.email}</a>
            <p className="footer-note">
              GOOD SEED FOSTER HOME is a subsidiary of {organization.legalName}.
            </p>
          </div>
        </div>
        <div className="site-shell footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {organization.legalName}. All
            rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}
