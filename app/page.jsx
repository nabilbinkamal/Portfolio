import { FIVERR_URL, WHATSAPP_URL, journey, processSteps, services } from './data';
import ContactActions from './contact-actions';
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
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />
      <MotionEffects />

      <main id="main" tabIndex="-1">
        {/* 1. Opening / Hero */}
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-visual" aria-hidden="true" />
          <div className="hero-ambient" aria-hidden="true" />
          <div className="ambient-orbs" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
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
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              Available for web &amp; app builds · Bangladesh
            </p>
          </div>
        </section>

        {/* 2. Overview / First-Scroll Statement */}
        <section className="section overview-section" id="overview" aria-labelledby="overview-title">
          <div className="section-shell">
            <div className="overview-grid">
              <p className="section-label" data-anim="slide-left">
                Overview
              </p>
              <div className="overview-copy">
                <h2 id="overview-title" data-anim="mask-up">
                  Websites and apps built for real&nbsp;launches.
                </h2>
                <p data-anim="fade-up" data-delay="1">
                  Whether you are opening an online store, running a community marketplace, or
                  turning a new idea into an app, I handle the build from structure to live domain.
                </p>
              </div>
            </div>

            <dl className="overview-facts">
              <div data-anim="rise-scale" data-delay="0">
                <dt>Focus</dt>
                <dd>Websites, e-commerce stores &amp; apps</dd>
              </div>
              <div data-anim="rise-scale" data-delay="1">
                <dt>Live work</dt>
                <dd>4 shipped websites across retail &amp; gaming</dd>
              </div>
              <div data-anim="rise-scale" data-delay="2">
                <dt>Working with me</dt>
                <dd>Direct communication via WhatsApp or Fiverr</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 3. Selected Work (Browser-framed previews + Modal + Index) */}
        <WorkSection />

        {/* 4. Closer Look Spotlight */}
        <SpotlightSection />

        {/* 5. Services */}
        <section className="section services-section" id="services" aria-labelledby="services-title">
          <div className="section-shell">
            <div className="section-head">
              <div className="section-title-group" data-anim="mask-up">
                <p className="section-label">Services</p>
                <h2 id="services-title">What I build.</h2>
              </div>
              <p className="section-intro" data-anim="fade-up" data-delay="1">
                Focused on reliable development — from first working version to live launch and
                ongoing updates.
              </p>
            </div>

            <ul className="ledger-list services-list">
              {services.map((service, i) => (
                <li
                  key={service.name}
                  className="ledger-row"
                  data-anim="ledger-in"
                  data-delay={String(i)}
                >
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
            <div className="section-head">
              <div className="section-title-group" data-anim="mask-up">
                <p className="section-label">Process</p>
                <h2 id="process-title">From idea to live URL.</h2>
              </div>
              <p className="section-intro" data-anim="fade-up" data-delay="1">
                A simple four-step workflow keeps every project transparent and easy to follow.
              </p>
            </div>

            <ol className="process-grid">
              {processSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="process-item"
                  data-anim="card-pop"
                  data-delay={String(i)}
                >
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
              <figure className="portrait-frame" data-anim="curtain">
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
                <div className="section-title-group" data-anim="mask-up">
                  <p className="section-label">About</p>
                  <h2 id="about-title">Hey, I’m Nabil.</h2>
                </div>

                <p className="about-bio" data-anim="fade-up" data-delay="1">
                  I’m a web and app developer based in Bangladesh. My background started around
                  interfaces at Frooxi, and it quickly turned into building complete websites,
                  online stores, and apps that people actually use every day.
                </p>

                <div className="journey" id="journey" aria-labelledby="journey-title">
                  <h3 id="journey-title" data-anim="fade-up">
                    My journey
                  </h3>
                  <ol className="journey-list">
                    {journey.map((item, i) => (
                      <li key={item.title} data-anim="slide-right" data-delay={String(i)}>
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
          <div className="ambient-orbs ambient-orbs--contact" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="section-shell contact-inner">
            <p className="section-label" data-anim="fade-up">
              Contact
            </p>
            <h2 id="contact-title" data-anim="mask-up" data-delay="1">
              Have a project in&nbsp;mind?
            </h2>
            <p className="contact-lead" data-anim="fade-up" data-delay="2">
              Tell me what kind of website or app you want to build, and I’ll get back to you with
              the clearest next step.
            </p>
            <div className="contact-actions-anim" data-anim="rise-scale" data-delay="3">
              <ContactActions />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" data-anim="fade-up">
        <div className="section-shell">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <a className="brand footer-brand" href="#home" aria-label="Nabil Bin Kamal home">
                <span className="brand-mark" aria-hidden="true">
                  N
                </span>
                <span>Nabil Bin Kamal</span>
              </a>
              <p className="footer-tagline">
                Web and app developer building fast sites, online stores, and practical digital
                products from idea to live launch.
              </p>
              <p className="footer-availability">
                <span className="status-dot" aria-hidden="true" />
                Available for new projects
              </p>
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Explore</p>
              <nav aria-label="Footer navigation" className="footer-nav">
                <a href="#work">Work</a>
                <a href="#services">Services</a>
                <a href="#process">Process</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
              </nav>
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Connect</p>
              <nav aria-label="Contact links" className="footer-nav">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer">
                  Fiverr <span aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">© 2026 Nabil Bin Kamal. All rights reserved.</p>
            <a className="footer-top" href="#home">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
