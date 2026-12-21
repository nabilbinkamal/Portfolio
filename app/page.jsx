import MotionEffects from './motion-effects';
import SiteHeader from './site-header';

const projects = [
  { name: 'Arham Clothing', domain: 'arhamclothing.com', style: 'copper' },
  { name: 'Blackhole Gadget', domain: 'blackholegadget.com', style: 'indigo' },
  { name: 'Desk Kingdom', domain: 'deskkingdom.online', style: 'forest' },
  { name: 'Aureon', domain: 'aureonbd.com', style: 'gold' },
];

const tools = ['Codex', 'Antigravity', 'Kiro', 'Qoder', 'Claude'];
const whatsappMessage = encodeURIComponent('Hi Nabil, I’d like to talk about building a website.');

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <MotionEffects />
      <main id="main" tabIndex="-1">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-visual" aria-hidden="true"></div>
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow">Dream <b>·</b> Plan <b>·</b> Achieve <span aria-hidden="true"></span></p>
            <h1 id="hero-title">
              <span className="hero-line"><span>Turn Ideas</span></span>
              <span className="hero-line"><span>Into <em>Impact.</em></span></span>
            </h1>
            <p className="hero-description">A space to think deeper, create bolder,<br className="hero-description-break" /> and grow further.</p>
            <a className="journey-link" href="#journey">
              <span className="journey-icon" aria-hidden="true"></span>
              Watch The Journey
            </a>
          </div>
          <div className="hero-bottom">
            <a href="#work" className="scroll-hint"><span aria-hidden="true"></span> Scroll to explore</a>
            <nav className="hero-sections" aria-label="Explore the portfolio">
              <span aria-label="Section 1 of 3"><strong>01</strong><i aria-hidden="true"></i>03</span>
              <a className="section-step section-step-back" href="#about" aria-label="Go to About"></a>
              <a className="section-step" href="#work" aria-label="Go to Work"></a>
            </nav>
          </div>
        </section>

        <section className="content-section work-section" id="work" aria-labelledby="work-title">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Work</p>
              <h2 id="work-title">Selected projects.</h2>
            </div>
            <p>Explore the websites I’ve worked on.</p>
          </div>
          <ul className="project-grid">
            {projects.map(({ name, domain, style }) => (
              <li key={domain} data-reveal>
                <a className={`project-card project-card--${style}`} href={`https://${domain}`} data-tilt>
                  <span className="project-art" aria-hidden="true"></span>
                  <h3>{name}</h3>
                  <span className="project-domain">{domain}</span>
                  <span className="project-action">Visit website</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">About · Developer</p>
              <h2 id="about-title">Hey, I’m Nabil.</h2>
            </div>
            <p>I’m a developer with a background in UI/UX design. I started at Frooxi, a software development company, where working on interfaces led me to learn how to build them.</p>
          </div>

          <div id="journey" className="journey" aria-labelledby="journey-title">
            <h3 id="journey-title" data-reveal>My journey</h3>
            <ol className="journey-list">
              <li data-reveal>
                <h4>UI/UX at Frooxi</h4>
                <p>I got my start designing interfaces at Frooxi.</p>
              </li>
              <li data-reveal>
                <h4>From design to development</h4>
                <p>I learned to code while working there and began building websites.</p>
              </li>
              <li data-reveal>
                <h4>What I’m doing now</h4>
                <p>I’ve completed my HSC and I’m preparing for university admission.</p>
              </li>
            </ol>
          </div>

          <div className="toolkit" data-reveal>
            <h3>Tools I use</h3>
            <ul>
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        </section>

        <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
          <div data-reveal>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Need a website?</h2>
            <p>Tell me what you want to build and what you need it to do.</p>
            <a className="primary-button" href={`https://wa.me/8801711673299?text=${whatsappMessage}`}>Message me on WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home">Nabil Bin Kamal</a>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
