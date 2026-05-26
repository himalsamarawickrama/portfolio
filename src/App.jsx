import { useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;600;700;800&display=swap');
  @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --bg3: #1a1a24;
    --surface: #16161f;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --accent: #7c6af7;
    --accent2: #5de4c7;
    --accent3: #f7a06a;
    --text: #e8e8f0;
    --muted: #7a7a8c;
    --muted2: #55556a;
    --tag-bg: rgba(124,106,247,0.12);
    --tag-border: rgba(124,106,247,0.3);
    --tag-text: #a89cf9;
    --green: #4ade80;
  }

  html { scroll-behavior: smooth; }

  body, #root {
    font-family: 'Syne', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  /* NAV */
  .pf-nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.2rem 2.5rem;
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0;
    background: rgba(10,10,15,0.85);
    backdrop-filter: blur(12px);
    z-index: 100;
  }
  .pf-nav-logo {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px; color: var(--accent2);
    letter-spacing: 0.02em; text-decoration: none;
  }
  .pf-nav-logo span { color: var(--muted); }
  .pf-nav-links { display: flex; gap: 2rem; list-style: none; }
  .pf-nav-links a {
    font-size: 13px; color: var(--muted); text-decoration: none;
    letter-spacing: 0.04em; font-weight: 500; transition: color 0.2s; cursor: pointer;
  }
  .pf-nav-links a:hover { color: var(--text); }
  .pf-nav-cta {
    font-family: 'JetBrains Mono', monospace; font-size: 12px;
    background: transparent; border: 1px solid var(--border2);
    color: var(--accent2); padding: 6px 16px; border-radius: 6px;
    text-decoration: none; transition: all 0.2s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .pf-nav-cta:hover { background: rgba(93,228,199,0.08); border-color: var(--accent2); }

  /* HERO */
  .pf-hero { padding: 5rem 2.5rem 4rem; max-width: 900px; margin: 0 auto; }
  .pf-badge {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'JetBrains Mono', monospace; font-size: 11px;
    color: var(--accent2); background: rgba(93,228,199,0.08);
    border: 1px solid rgba(93,228,199,0.2);
    padding: 5px 12px; border-radius: 100px;
    margin-bottom: 2rem; letter-spacing: 0.06em;
  }
  .pf-badge::before {
    content: ''; width: 6px; height: 6px;
    background: var(--accent2); border-radius: 50%;
    animation: pf-blink 2s ease-in-out infinite;
  }
  @keyframes pf-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .pf-h1 {
    font-size: clamp(2.8rem, 6vw, 4.5rem); font-weight: 800;
    line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 0.3rem;
  }
  .pf-h1 .acc { color: var(--accent); }
  .pf-sub {
    font-family: 'JetBrains Mono', monospace; font-size: 14px;
    color: var(--muted); margin-bottom: 1.5rem; letter-spacing: 0.02em;
  }
  .pf-sub span { color: var(--accent3); }
  .pf-desc {
    font-size: 1.05rem; color: var(--muted); max-width: 520px;
    line-height: 1.75; margin-bottom: 2.5rem;
  }
  .pf-actions { display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; margin-bottom: 3.5rem; }

  .pf-btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--accent); color: #fff;
    font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 600;
    padding: 10px 22px; border-radius: 8px; text-decoration: none; transition: all 0.2s;
  }
  .pf-btn-primary:hover { background: #9080fa; transform: translateY(-1px); }
  .pf-btn-ghost {
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: var(--muted);
    font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 500;
    padding: 10px 20px; border-radius: 8px; text-decoration: none;
    border: 1px solid var(--border2); transition: all 0.2s;
  }
  .pf-btn-ghost:hover { color: var(--text); border-color: rgba(255,255,255,0.2); }

  .pf-stats { display: flex; gap: 2.5rem; padding-top: 2rem; border-top: 1px solid var(--border); flex-wrap: wrap; }
  .pf-stat { display: flex; flex-direction: column; gap: 3px; }
  .pf-stat-num { font-size: 1.6rem; font-weight: 800; letter-spacing: -0.02em; line-height: 1; }
  .pf-stat-label {
    font-family: 'JetBrains Mono', monospace; font-size: 11px;
    color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase;
  }

  /* SHARED */
  .pf-divider { width: 100%; height: 1px; background: var(--border); }
  .pf-section { padding: 4rem 2.5rem; max-width: 900px; margin: 0 auto; }
  .pf-section-label {
    font-family: 'JetBrains Mono', monospace; font-size: 11px;
    color: var(--accent2); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.5rem;
  }
  .pf-section-title { font-size: 1.8rem; font-weight: 700; margin-bottom: 2.5rem; letter-spacing: -0.02em; }

  /* SKILLS */
  .pf-skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
  .pf-skill-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 1.1rem 1.25rem; transition: border-color 0.2s;
  }
  .pf-skill-card:hover { border-color: var(--border2); }
  .pf-skill-cat {
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    color: var(--muted2); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.6rem;
  }
  .pf-skill-list { display: flex; flex-wrap: wrap; gap: 5px; }
  .pf-tag {
    font-size: 12px; background: var(--tag-bg); border: 1px solid var(--tag-border);
    color: var(--tag-text); padding: 3px 9px; border-radius: 4px; font-weight: 500;
  }
  .pf-tag.green { background: rgba(74,222,128,0.08); border-color: rgba(74,222,128,0.25); color: #6ee7a0; }
  .pf-tag.amber { background: rgba(251,191,36,0.08); border-color: rgba(251,191,36,0.25); color: #fcd34d; }
  .pf-tag.coral { background: rgba(247,160,106,0.1); border-color: rgba(247,160,106,0.25); color: #f9b686; }

  /* PROJECTS */
  .pf-projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.2rem; }
  .pf-project-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 1.4rem;
    display: flex; flex-direction: column; gap: 0.85rem;
    transition: all 0.2s; text-decoration: none; color: inherit;
  }
  .pf-project-card:hover { border-color: var(--border2); transform: translateY(-2px); background: var(--bg3); }
  .pf-project-header { display: flex; align-items: flex-start; justify-content: space-between; }
  .pf-project-icon {
    width: 36px; height: 36px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
  }
  .pf-project-icon.purple { background: rgba(124,106,247,0.15); color: var(--accent); }
  .pf-project-icon.teal   { background: rgba(93,228,199,0.12); color: var(--accent2); }
  .pf-project-icon.coral  { background: rgba(247,160,106,0.12); color: var(--accent3); }
  .pf-project-icon.green  { background: rgba(74,222,128,0.12); color: var(--green); }
  .pf-project-arrow { color: var(--muted2); font-size: 16px; transition: color 0.2s; }
  .pf-project-card:hover .pf-project-arrow { color: var(--accent); }
  .pf-project-name { font-size: 15px; font-weight: 700; letter-spacing: -0.01em; }
  .pf-project-desc { font-size: 13px; color: var(--muted); line-height: 1.6; flex: 1; }
  .pf-project-tags { display: flex; flex-wrap: wrap; gap: 5px; }
  .pf-project-tag {
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    background: rgba(255,255,255,0.04); border: 1px solid var(--border);
    color: var(--muted); padding: 2px 7px; border-radius: 3px; letter-spacing: 0.03em;
  }

  /* CONTACT */
  .pf-contact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
  .pf-contact-card {
    display: flex; flex-direction: column; gap: 10px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 1.25rem;
    text-decoration: none; color: inherit; transition: all 0.2s;
  }
  .pf-contact-card:hover { border-color: var(--border2); background: var(--bg3); transform: translateY(-1px); }
  .pf-contact-icon {
    width: 36px; height: 36px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center; font-size: 18px;
  }
  .pf-contact-icon.github   { background: rgba(255,255,255,0.06); color: var(--text); }
  .pf-contact-icon.linkedin { background: rgba(10,102,194,0.15); color: #4a9fd4; }
  .pf-contact-icon.phone    { background: rgba(74,222,128,0.1); color: var(--green); }
  .pf-contact-icon.email    { background: rgba(247,160,106,0.1); color: var(--accent3); }
  .pf-contact-label {
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    color: var(--muted2); letter-spacing: 0.08em; text-transform: uppercase;
  }
  .pf-contact-value { font-size: 13px; font-weight: 600; }
  .pf-contact-sub   { font-size: 11px; color: var(--muted); }

  /* FOOTER */
  .pf-footer {
    border-top: 1px solid var(--border); padding: 2rem 2.5rem;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem; max-width: 900px; margin: 0 auto;
  }
  .pf-footer-mono { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted2); }
  .pf-footer-dot  { color: var(--green); }

  @media (max-width: 600px) {
    .pf-nav { padding: 1rem 1.25rem; }
    .pf-nav-links { display: none; }
    .pf-hero, .pf-section, .pf-footer { padding-left: 1.25rem; padding-right: 1.25rem; }
  }
`;

const projects = [
  {
    href: "https://github.com/himalsamarawickrama/payroll-lk",
    icon: "teal", iconClass: "ti-cash",
    name: "Payroll LK",
    desc: "Full-stack payroll management system for Sri Lanka. TypeScript-first with a client-server architecture, deployed on Vercel.",
    tags: ["TypeScript", "CSS", "Docker", "Vercel"],
  },
  {
    href: "https://github.com/himalsamarawickrama/INVENTORY-PROJECT",
    icon: "purple", iconClass: "ti-package",
    name: "Inventory Project",
    desc: "JavaScript-based inventory management system for tracking and managing stock efficiently.",
    tags: ["JavaScript"],
  },
  {
    href: "https://github.com/himalsamarawickrama/Empolyee-_Management_System",
    icon: "coral", iconClass: "ti-users",
    name: "Employee Management",
    desc: "PHP-powered employee management system for handling HR data, records, and workforce information.",
    tags: ["PHP"],
  },
  {
    href: "https://github.com/himalsamarawickrama/CT_2021_037",
    icon: "green", iconClass: "ti-code",
    name: "CT_2021_037",
    desc: "Java project demonstrating core programming and system design principles built as coursework.",
    tags: ["Java"],
  },
  {
    href: "https://github.com/himalsamarawickrama/IMS",
    icon: "purple", iconClass: "ti-database",
    name: "IMS",
    desc: "Information Management System — a structured solution for organizing and managing key data workflows.",
    tags: ["System Design"],
  },
  {
    href: "https://github.com/himalsamarawickrama/recycle-hub-viva",
    icon: "teal", iconClass: "ti-recycle",
    name: "Recycle Hub",
    desc: "JavaScript web app contributing to a collaborative recycling platform.",
    tags: ["JavaScript", "Collaborative"],
  },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Portfolio() {
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  return (
    <div>
      {/* NAV */}
      <nav className="pf-nav">
        <a href="#" className="pf-nav-logo"><span>~/</span>himal</a>
        <ul className="pf-nav-links">
          <li><a onClick={() => scrollTo("skills")}>Skills</a></li>
          <li><a onClick={() => scrollTo("projects")}>Projects</a></li>
          <li><a onClick={() => scrollTo("contact")}>Contact</a></li>
        </ul>
        <a href="https://github.com/himalsamarawickrama" target="_blank" rel="noopener noreferrer" className="pf-nav-cta">
          <i className="ti ti-brand-github" aria-hidden="true" /> GitHub
        </a>
      </nav>

      {/* HERO */}
      <div className="pf-hero">
        <div className="pf-badge">AVAILABLE FOR OPPORTUNITIES</div>
        <h1 className="pf-h1">Himal<br /><span className="acc">Samarawickrama</span></h1>
        <div className="pf-sub">$ whoami → <span>Software Developer · Sri Lanka 🇱🇰</span></div>
        <p className="pf-desc">
          Building full-stack systems that solve real problems — from payroll platforms and inventory management to employee systems. Comfortable across the stack with Java, TypeScript, PHP, and JavaScript.
        </p>
        <div className="pf-actions">
          <a href="https://github.com/himalsamarawickrama" target="_blank" rel="noopener noreferrer" className="pf-btn-primary">
            <i className="ti ti-brand-github" aria-hidden="true" /> View GitHub
          </a>
          <a href="https://www.linkedin.com/in/himal-samarawickrama/" target="_blank" rel="noopener noreferrer" className="pf-btn-ghost">
            <i className="ti ti-brand-linkedin" aria-hidden="true" /> LinkedIn
          </a>
        </div>
        <div className="pf-stats">
          <div className="pf-stat"><div className="pf-stat-num">6</div><div className="pf-stat-label">Repositories</div></div>
          <div className="pf-stat"><div className="pf-stat-num">4+</div><div className="pf-stat-label">Languages</div></div>
          <div className="pf-stat"><div className="pf-stat-num">Full</div><div className="pf-stat-label">Stack</div></div>
        </div>
      </div>

      <div className="pf-divider" />

      {/* SKILLS */}
      <section className="pf-section" id="skills">
        <div className="pf-section-label">// tech stack</div>
        <h2 className="pf-section-title">What I work with</h2>
        <div className="pf-skills-grid">
          <div className="pf-skill-card">
            <div className="pf-skill-cat">Languages</div>
            <div className="pf-skill-list">
              {["Java", "TypeScript", "JavaScript", "PHP"].map(s => <span key={s} className="pf-tag">{s}</span>)}
            </div>
          </div>
          <div className="pf-skill-card">
            <div className="pf-skill-cat">Frontend</div>
            <div className="pf-skill-list">
              {["React", "HTML", "CSS"].map(s => <span key={s} className="pf-tag green">{s}</span>)}
            </div>
          </div>
          <div className="pf-skill-card">
            <div className="pf-skill-cat">Backend</div>
            <div className="pf-skill-list">
              {["Node.js", "REST APIs", "Java"].map(s => <span key={s} className="pf-tag amber">{s}</span>)}
            </div>
          </div>
          <div className="pf-skill-card">
            <div className="pf-skill-cat">DevOps &amp; Tools</div>
            <div className="pf-skill-list">
              {["Docker", "Git", "Vercel"].map(s => <span key={s} className="pf-tag coral">{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      <div className="pf-divider" />

      {/* PROJECTS */}
      <section className="pf-section" id="projects">
        <div className="pf-section-label">// selected work</div>
        <h2 className="pf-section-title">Projects</h2>
        <div className="pf-projects-grid">
          {projects.map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="pf-project-card">
              <div className="pf-project-header">
                <div className={`pf-project-icon ${p.icon}`}>
                  <i className={`ti ${p.iconClass}`} aria-hidden="true" />
                </div>
                <i className="ti ti-arrow-up-right pf-project-arrow" aria-hidden="true" />
              </div>
              <div className="pf-project-name">{p.name}</div>
              <div className="pf-project-desc">{p.desc}</div>
              <div className="pf-project-tags">
                {p.tags.map(t => <span key={t} className="pf-project-tag">{t}</span>)}
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="pf-divider" />

      {/* CONTACT */}
      <section className="pf-section" id="contact">
        <div className="pf-section-label">// get in touch</div>
        <h2 className="pf-section-title">Contact</h2>
        <div className="pf-contact-grid">
          <a href="https://github.com/himalsamarawickrama" target="_blank" rel="noopener noreferrer" className="pf-contact-card">
            <div className="pf-contact-icon github"><i className="ti ti-brand-github" aria-hidden="true" /></div>
            <div>
              <div className="pf-contact-label">GitHub</div>
              <div className="pf-contact-value">himalsamarawickrama</div>
              <div className="pf-contact-sub">github.com</div>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/himal-samarawickrama/" target="_blank" rel="noopener noreferrer" className="pf-contact-card">
            <div className="pf-contact-icon linkedin"><i className="ti ti-brand-linkedin" aria-hidden="true" /></div>
            <div>
              <div className="pf-contact-label">LinkedIn</div>
              <div className="pf-contact-value">Himal Samarawickrama</div>
              <div className="pf-contact-sub">linkedin.com/in/himal-samarawickrama</div>
            </div>
          </a>
          <a href="tel:+94768365307" className="pf-contact-card">
            <div className="pf-contact-icon phone"><i className="ti ti-phone" aria-hidden="true" /></div>
            <div>
              <div className="pf-contact-label">Phone</div>
              <div className="pf-contact-value">076 836 5307</div>
              <div className="pf-contact-sub">Sri Lanka</div>
            </div>
          </a>
          {/* Update href below with your real email */}
          <a href="mailto:himal3171@email.com" className="pf-contact-card">
            <div className="pf-contact-icon email"><i className="ti ti-mail" aria-hidden="true" /></div>
            <div>
              <div className="pf-contact-label">Email</div>
              <div className="pf-contact-value">Send a message</div>
              <div className="pf-contact-sub">himal3171@gmail.com</div>
            </div>
          </a>
        </div>
      </section>

      <div className="pf-divider" />

      {/* FOOTER */}
      <footer className="pf-footer">
        <span className="pf-footer-mono"><span className="pf-footer-dot">●</span> Himal Samarawickrama — 2026</span>
        <span className="pf-footer-mono">built with ❤ &amp; TypeScript</span>
      </footer>
    </div>
  );
}