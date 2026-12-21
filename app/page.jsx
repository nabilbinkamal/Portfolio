import {
  FIVERR_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  journey,
  processSteps,
  services,
} from './data';
import MotionEffects from './motion-effects';
import SiteHeader from './site-header';
import SpotlightSection from './spotlight-section';
import WorkSection from './work-section';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <MotionEffects />

      <main id="main" tabIndex="-1">
        {/* 1. Opening / Hero */}
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-visual" aria-hidden="true" />
          <div className="hero-shell">
            <div className="hero-content">
              <h1 id="hero-title">
                <span className="hero-line">
                  <span>Turn Ideas</span>
                </span>
                <span className="hero-line">
                  <span>
                    Into <em>Impact.</em>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                Web and app developer building fast websites, online stores, and practical apps for
                brands and active communities.
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#contact">
                  Start a project
                </a>
                <a className="button-ghost" href="#work">
                  View selected work
                </a>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <a href="#overview" className="scroll-hint">
              <span aria-hidden="true" />
              Scroll to explore
            </a>
            <p className="hero-location">Web &amp; app development · Bangladesh</p>
          </div>
        </section>

        {/* 2. Overview / First-Scroll Statement */}
        <section className="section overview-section" id="overview" aria-labelledby="overview-title">
          <div className="section-shell">
            <div className="overview-grid" data-reveal>
              <p className="section-label">Overview</p>
              <div className="overview-copy">
                <h2 id="overview-title">
                  Websites and apps built for real&nbsp;launches.
                </h2>
                <p>
                  Whether you are opening an online store, running a community marketplace, or
                  turning a new idea into an app, I handle the build from structure to live domain.
                </p>
              </div>
            </div>

            <dl className="overview-facts" data-reveal>
              <div>
                <dt>Focus</dt>
                <dd>Websites, e-commerce stores &amp; apps</dd>
              </div>
              <div>
                <dt>Live work</dt>
                <dd>4 shipped websites across retail &amp; gaming</dd>
              </div>
              <div>
                <dt>Working with me</dt>
                <dd>Direct communication via WhatsApp or Fiverr</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 3. Selected Work (Gallery / Index) */}
        <WorkSection />

        {/* 4. Closer Look Spotlight */}
        <SpotlightSection />

        {/* 5. Services */}
        <section className="section services-section" id="services" aria-labelledby="services-title">
          <div className="section-shell">
            <div className="section-head" data-reveal>
              <div className="section-title-group">
                <p className="section-label">Services</p>
                <h2 id="services-title">What I build.</h2>
              </div>
              <p className="section-intro">
                Focused on reliable development — from first working version to live launch and
                ongoing updates.
              </p>
            </div>

            <ul className="ledger-list services-list">
              {services.map((service) => (
                <li key={service.name} className="ledger-row" data-reveal>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="ledger-meta">{service.scope}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Process */}
        <section className="section process-section" id="process" aria-labelledby="process-title">
          <div className="section-shell">
            <div className="section-head" data-reveal>
              <div className="section-title-group">
                <p className="section-label">Process</p>
                <h2 id="process-title">From idea to live URL.</h2>
              </div>
              <p className="section-intro">
                A simple four-step workflow keeps every project transparent and easy to follow.
              </p>
            </div>

            <ol className="process-grid">
              {processSteps.map((step) => (
                <li key={step.title} className="process-item" data-reveal>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. About & Journey (+ Portrait Frame) */}
        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-shell">
            <div className="about-layout">
              {/*
                Portrait slot: To add your photo later, save it as
                public/images/nabil-portrait.jpg and replace the
                .portrait-monogram block below with:
                <img
                  src="/images/nabil-portrait.jpg"
                  alt="Portrait of Nabil Bin Kamal"
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              */}
              <figure className="portrait-frame" data-reveal>
                <div className="portrait-canvas" aria-hidden="true">
                  <span className="portrait-monogram">NB</span>
                  <span className="portrait-accent-line" />
                </div>
                <figcaption>
                  <span>Nabil Bin Kamal</span>
                  <span>Web &amp; App Developer · BD</span>
                </figcaption>
              </figure>

              <div className="about-content">
                <div className="section-title-group" data-reveal>
                  <p className="section-label">About</p>
                  <h2 id="about-title">Hey, I’m Nabil.</h2>
                </div>

                <p className="about-bio" data-reveal>
                  I’m a web and app developer based in Bangladesh. My background started around
                  interfaces at Frooxi, and it quickly turned into building complete websites,
                  online stores, and apps that people actually use every day.
                </p>

                <div className="journey" id="journey" aria-labelledby="journey-title">
                  <h3 id="journey-title" data-reveal>
                    My journey
                  </h3>
                  <ol className="journey-list">
                    {journey.map((item) => (
                      <li key={item.title} data-reveal>
                        <div className="journey-heading">
                          <span className="journey-period">{item.period}</span>
                          <h4>{item.title}</h4>
                        </div>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact */}
        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-shell contact-inner" data-reveal>
            <p className="section-label">Contact</p>
            <h2 id="contact-title">Have a project in&nbsp;mind?</h2>
            <p className="contact-lead">
              Tell me what kind of website or app you want to build, and I’ll get back to you with
              the clearest next step.
            </p>

            <div className="contact-actions">
              <a
                className="button-primary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
              <a
                className="button-secondary"
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hire me on Fiverr
              </a>
            </div>

            <dl className="contact-meta">
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_DISPLAY}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Fiverr</dt>
                <dd>
                  <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer">
                    fiverr.com/nabil_bin_kamal
                  </a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Bangladesh</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="footer-brand" href="#home">
            Nabil Bin Kamal
          </a>
          <nav aria-label="Footer navigation" className="footer-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="footer-top" href="#home">
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
