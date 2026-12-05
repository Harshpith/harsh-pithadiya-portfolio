import { useEffect, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./styles.css";

const githubUrl = "https://github.com/Harshpith/-Tailor-Management";
const linkedinUrl =
  "https://www.linkedin.com/in/harsh-pithadiya-61b4b83ab";
const email = "harshcpithadiya@gmail.com";

const navigation = [
  ["work", "Work"],
  ["approach", "Approach"],
  ["about", "About"],
  ["contact", "Contact"],
] as const;

const capabilities = [
  { title: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Vite"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Data & tooling", items: ["MongoDB", "Mongoose", "Git", "GitHub"] },
  { title: "Currently expanding", items: ["TypeScript", "Testing", "Accessibility"] },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "work", "approach", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-wrap container" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            <span className="wordmark-mark">H.</span>
            <span>Harsh Pithadiya</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <div
            className={`nav-links ${menuOpen ? "is-open" : ""}`}
            id="primary-navigation"
          >
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="nav-contact" href={`mailto:${email}`}>Let&apos;s talk <Arrow /></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero container" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot" /> SOFTWARE ENGINEERING STUDENT · INDIA</p>
            <h1>I turn real-world problems into <em>working software.</em></h1>
            <p className="hero-description">
              I&apos;m Harsh, a Computer Engineering student who enjoys building
              practical web products across the frontend, backend, and database.
              My current focus is full-stack development and writing software
              that is useful to the people who rely on it.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
              <a className="text-link" href={`mailto:${email}`}>Get in touch <Arrow /></a>
            </div>
            <div className="hero-meta">
              <span>BE Computer Engineering</span><span className="meta-divider" />
              <span>KSV University · Class of 2028</span>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Developer profile">
            <div className="profile-art">
              <div className="profile-orbit orbit-one" />
              <div className="profile-orbit orbit-two" />
              <span className="profile-initials">HP</span>
              <span className="profile-index">INDEPENDENTLY BUILT · 01</span>
            </div>
            <div className="aside-note">
              <span className="note-label">CURRENTLY BUILDING</span>
              <strong>THREAD &amp; NEEDLE</strong>
              <span>A business platform for tailoring workflows.</span>
            </div>
          </aside>
        </section>

        <section className="work-section section container" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>Projects with a <em>purpose.</em></h2>
            </div>
            <p className="section-intro">I learn by building, testing, fixing, and improving products that solve concrete problems.</p>
          </div>

          <article className="featured-project">
            <div className="project-visual">
              <div className="browser-frame">
                <div className="browser-top"><span /><span /><span /><small>THREAD &amp; NEEDLE / OVERVIEW</small></div>
                <div className="dashboard-preview">
                  <div className="preview-sidebar"><b>TN.</b><i /><i /><i /><i /><i /></div>
                  <div className="preview-main">
                    <div className="preview-heading"><span>Business overview</span><b>Today ↗</b></div>
                    <div className="preview-stats"><div><small>ORDERS</small><strong>Manage</strong></div><div><small>CUSTOMERS</small><strong>Track</strong></div><div><small>REVENUE</small><strong>Review</strong></div></div>
                    <div className="preview-lower"><div className="preview-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="preview-list"><i /><i /><i /></div></div>
                  </div>
                </div>
              </div>
              <span className="visual-caption">PRODUCT STUDY / 001</span>
            </div>
            <div className="featured-copy">
              <div className="project-topline"><span>FLAGSHIP PROJECT</span><span>FULL-STACK WEB APP</span></div>
              <h3>THREAD <span>&amp;</span><br />NEEDLE</h3>
              <p className="project-lede">A tailor-management platform designed to bring customer records, garment measurements, orders, and day-to-day business operations into one workflow.</p>
              <div className="project-details">
                <div><b>THE CHALLENGE</b><p>Manual tailoring workflows can scatter customer details, measurements, and order progress across notebooks and conversations.</p></div>
                <div><b>MY ENGINEERING WORK</b><p>Built a React frontend and Node/Express API backed by MongoDB, including authentication, role-based access, validation, and business reporting.</p></div>
              </div>
              <div className="tag-list"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>JWT</span><span>REST API</span></div>
              <a className="project-link" href={githubUrl} target="_blank" rel="noreferrer">Explore the repository <Arrow /></a>
              <p className="small-note">The interface illustration above is a portfolio preview, not a live product screenshot.</p>
            </div>
          </article>

          <div className="secondary-projects">
            <article className="secondary-card">
              <div className="secondary-number">02</div>
              <p className="eyebrow">HACKATHON PROJECT</p>
              <h3>WASTE360</h3>
              <p>A website project developed for the Smart India Hackathon 2026. I contributed to building a web-based solution in a collaborative, time-constrained setting.</p>
              <span className="project-status">SIH 2026</span>
            </article>
            <article className="secondary-card secondary-card-note">
              <div className="secondary-number">03</div>
              <p className="eyebrow">HOW I WORK</p>
              <h3>Build. Debug.<br /><em>Understand.</em></h3>
              <p>I value understanding why something works, tracing bugs to their source, and improving code in small, reviewable steps.</p>
              <a href="#approach" className="project-link">My engineering approach <Arrow /></a>
            </article>
          </div>
        </section>

        <section className="approach-section section" id="approach">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">02 / ENGINEERING TOOLKIT</p><h2>Tools I use to <em>make things work.</em></h2></div>
              <p className="section-intro">A practical toolkit developed through project work, with a deliberate focus on strengthening engineering fundamentals.</p>
            </div>
            <div className="capability-grid">
              {capabilities.map((group, index) => (
                <article className="capability" key={group.title}>
                  <span className="capability-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
            <div className="principles">
              <p className="eyebrow">ENGINEERING PRINCIPLES</p>
              <div><strong>Readable code.</strong><strong>Useful validation.</strong><strong>Clear documentation.</strong><strong>Thoughtful interfaces.</strong></div>
            </div>
          </div>
        </section>

        <section className="about-section section container" id="about">
          <div className="about-title">
            <p className="eyebrow">03 / A LITTLE ABOUT ME</p>
            <h2>Curious by nature.<br /><em>Consistent by choice.</em></h2>
          </div>
          <div className="about-content">
            <p className="about-lede">I&apos;m pursuing a BE in Computer Engineering at KSV University, graduating in 2028. I&apos;m interested in software engineering because it brings problem-solving, design, and practical impact together.</p>
            <p>Building THREAD &amp; NEEDLE has given me hands-on experience with application structure, API integration, database-backed features, authentication, access control, and debugging a growing codebase.</p>
            <p>Outside development, I have represented in All India University badminton championships three times. Competitive sport has helped me value preparation, teamwork, and composure under pressure.</p>
            <div className="education-card">
              <span className="eyebrow">EDUCATION</span>
              <strong>BE · Computer Engineering</strong>
              <span>KSV University</span>
              <span>Expected graduation · 2028</span>
            </div>
            <div className="certificate-row">
              <div><span className="eyebrow">CERTIFICATION</span><strong>The Joy of Computing Using Python</strong><span>NPTEL · IIT Madras · 70% · 2026</span></div>
              <a href="/nptel-certificate.pdf" target="_blank" rel="noreferrer">View certificate <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">04 / CONTACT</p>
              <h2>Have a problem<br />worth <em>building for?</em></h2>
              <p className="contact-copy">I&apos;m looking for software engineering internship opportunities where I can contribute, learn from experienced engineers, and keep building.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${email}`}>Email Harsh <Arrow /></a>
              <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner"><span>© {new Date().getFullYear()} Harsh Pithadiya</span><span>Designed with intention. Built with code.</span><a href="#home">Back to top ↑</a></div>
      </footer>
      <SpeedInsights />
    </>
  );
}
