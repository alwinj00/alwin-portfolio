import React, { useState, useEffect, useRef } from 'react';
import './App.css';

/* ═══════════════════════════════════════════
   CYBERPUNK OVERLAYS
═══════════════════════════════════════════ */
function Overlays() {
  return (
    <>
      <div className="scanlines" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="glitch-overlay" aria-hidden="true" />
    </>
  );
}

/* ═══════════════════════════════════════════
   CURSOR
═══════════════════════════════════════════ */
function Cursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', move);

    let raf;
    const animate = () => {
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.15;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.15;
      if (cursorRef.current)
        cursorRef.current.style.transform = `translate(${pos.current.x - 15}px, ${pos.current.y - 15}px)`;
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${dotPos.current.x - 2}px, ${dotPos.current.y - 2}px)`;
      raf = requestAnimationFrame(animate);
    };
    animate();

    const over = () => cursorRef.current?.classList.add('cursor--hover');
    const out = () => cursorRef.current?.classList.remove('cursor--hover');

    // Use an interval to re-attach listeners if content changes
    const interval = setInterval(() => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.removeEventListener('mouseenter', over);
        el.removeEventListener('mouseleave', out);
        el.addEventListener('mouseenter', over);
        el.addEventListener('mouseleave', out);
      });
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

/* ═══════════════════════════════════════════
   NAV
═══════════════════════════════════════════ */
function Nav({ active }) {
  const links = ['about', 'experience', 'projects', 'skills', 'contact'];
  return (
    <nav className="nav">
      <a href="#hero" className="nav-logo">ALWIN_JOMON</a>
      <ul className="nav-links">
        {links.map((l, i) => (
          <li key={l}>
            <a href={`#${l}`} className={`nav-link ${active === l ? 'nav-link--active' : ''}`}>
              <span className="nav-link-num">{String(i + 1).padStart(2, '0')}</span>{l}
            </a>
          </li>
        ))}
      </ul>
      <a href="mailto:alwinjn10@gmail.com" className="nav-cta">
        <span>CONTACT_ME</span>
      </a>
    </nav>
  );
}

/* ═══════════════════════════════════════════
   TYPEWRITER
═══════════════════════════════════════════ */
function Typewriter({ phrases }) {
  const [text, setText] = useState('');
  const [pidx, setPidx] = useState(0);
  const [typing, setTyping] = useState(true);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = phrases[pidx];
    if (typing) {
      if (text.length < current.length) {
        timeoutRef.current = setTimeout(() => setText(current.slice(0, text.length + 1)), 50);
      } else {
        timeoutRef.current = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (text.length > 0) {
        timeoutRef.current = setTimeout(() => setText(t => t.slice(0, -1)), 30);
      } else {
        setPidx(i => (i + 1) % phrases.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeoutRef.current);
  }, [text, typing, pidx, phrases]);

  return (
    <div className="hero-typewriter-wrap">
      &gt; {text}<span className="hero-caret">_</span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MATRIX RAIN (Cyber Rain)
═══════════════════════════════════════════ */
function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const columns = Math.floor(width / 20);
    const drops = new Array(columns).fill(1);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"\'#&_(),.;:?!\\|{}<>[]';

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#fcee0a'; // Cyber yellow
      ctx.font = '15px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-rain" style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, opacity: 0.15 }} />;
}

/* ═══════════════════════════════════════════
   SCRAMBLE TEXT
═══════════════════════════════════════════ */
function ScrambleText({ text }) {
  const [display, setDisplay] = useState(text);
  const chars = '!<>-_\\/[]{}—=+*^?#________';

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      const scrambled = text.split('').map((char, i) => {
        if (i < frame / 3) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');

      setDisplay(scrambled);
      if (frame > text.length * 3) clearInterval(interval);
      frame++;
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}

/* ═══════════════════════════════════════════
   HERO
═══════════════════════════════════════════ */
function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 120); }, []);

  const phrases = [
    'PYTHON_DEV',
    'DJANGO_EXPERT',
    'REACT_ARCHITECT',
  ];

  return (
    <section id="hero" className="hero">
      <div className={`hero-content ${visible ? 'hero-content--visible' : ''}`} style={{ textAlign: 'left', maxWidth: '1000px' }}>
        <div className="hero-badge cyber-flicker">// USER_IDENTIFIED</div>

        <h1 className="hero-name-alt" style={{ fontSize: 'clamp(4rem, 12vw, 9rem)', color: 'var(--cy-yellow)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
          <ScrambleText text="ALWIN.J" />
        </h1>

        <Typewriter phrases={phrases} />

        <p className="hero-sub" style={{ margin: '0 0 3rem 0', borderLeft: '4px solid var(--cy-yellow)', paddingLeft: '20px' }}>
          CORE_DEV // BUILDING SCALABLE DIGITAL INFRASTRUCTURE.
        </p>

        <div className="hero-ctas" style={{ justifyContent: 'flex-start' }}>
          <a href="#projects" className="btn btn--primary">ACCESS_DATA</a>
          <a href="#contact" className="btn btn--ghost">SEND_SIGNAL</a>
        </div>

        <div className="hero-socials" style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', justifyContent: 'flex-start' }}>
          <a href="https://www.linkedin.com/in/alwin-jomon-81b258837b" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ fontSize: '0.8rem' }}>
            [ LINKEDIN ]
          </a>
          <a href="mailto:alwinjn10@gmail.com" className="nav-link" style={{ fontSize: '0.8rem' }}>
            [ EMAIL ]
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   REVEAL
═══════════════════════════════════════════ */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${vis ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════
   SECTION HEADER
═══════════════════════════════════════════ */
function SectionHeader({ num, title }) {
  return (
    <Reveal className="section-header">
      <span className="section-eyebrow cyber-flicker">ID_{num}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </Reveal>
  );
}

/* ═══════════════════════════════════════════
   ABOUT
═══════════════════════════════════════════ */
function About() {
  return (
    <section id="about" className="section about">
      <SectionHeader num="01" title="BIO_DATA" />
      <div className="about-grid">
        <Reveal delay={100} className="about-text">
          <p>
            I AM A MOTIVATED <strong>PYTHON FULL STACK DEVELOPER</strong> WITH A YEAR OF HANDS-ON EXPERIENCE.
          </p>
          <p>
            SPECIALIZING IN <strong>DJANGO &amp; REACT</strong>. I HAVE ENGINEERED ROBUST REST APIs AND OPTIMIZED DATABASE SCHEMAS.
          </p>
          <p>
            BCA GRADUATE FROM MAHATMA GANDHI UNIVERSITY. ACTIVELY SEEKING ELITE SQUADS TO BUILD THE FUTURE.
          </p>
          <div className="about-location">
            LOC: KOTTAYAM_INDIA // NET: STABLE
          </div>
        </Reveal>

        <Reveal delay={200} className="about-card-wrap">
          <div className="about-card">
            <div className="about-card-header">
              PROFILE.DATA
            </div>
            <div className="about-card-code">
              {`{
  "name": "Alwin Jomon",
  "status": "Available",
  "stack": ["Python", "Django", "React"],
  "mission": "Full Stack Excellence"
}`}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   EXPERIENCE
═══════════════════════════════════════════ */
const experiences = [
  {
    role: 'Python Full Stack Intern',
    company: 'SMEC Labs',
    period: '2025.06 - 2026.01',
    bullets: [
      'Engineered backend modules with Django.',
      'Constructed RESTful API infrastructure.',
      'Optimized PostgreSQL for max hardware efficiency.',
    ],
  },
];

function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" className="section">
      <SectionHeader num="02" title="WORK_HISTORY" />
      <div className="exp-layout">
        <div className="exp-tabs">
          {experiences.map((e, i) => (
            <button key={i} className={`exp-tab ${open === i ? 'exp-tab--active' : ''}`} onClick={() => setOpen(i)}>
              {e.company}
            </button>
          ))}
        </div>
        {experiences.map((e, i) => (
          <Reveal key={i} className={`exp-panel ${open === i ? 'exp-panel--visible' : 'exp-panel--hidden'}`}>
            <div className="exp-role">{e.role}</div>
            <div className="exp-meta">
              <span className="exp-company">{e.company}</span>
              <span className="exp-period">{e.period}</span>
            </div>
            <ul className="exp-bullets">
              {e.bullets.map((b, j) => (
                <li key={j}><span className="exp-bullet-arrow">&gt;&gt;</span>{b}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PROJECTS
═══════════════════════════════════════════ */
const projects = [
  {
    num: '01',
    title: 'SHOPZONE_v1.0',
    desc: 'ELITE E-COMMERCE ENGINE. JWT AUTH, REAL-TIME SYNC.',
    tags: ['Next.js', 'PostgreSQL', 'JWT'],
  },
  {
    num: '02',
    title: 'E-LIBRARY_SYS',
    desc: 'SECURE DIGITAL ARCHIVE WITH FULL-TEXT SEARCH.',
    tags: ['Django', 'Python', 'PostgreSQL'],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeader num="03" title="PROTOTYPES" />
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.num} delay={i * 100} className="project-card" style={{ transition: 'transform 0.3s ease' }}>
            <div onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const xc = rect.width / 2;
              const yc = rect.height / 2;
              const dx = x - xc;
              const dy = y - yc;
              e.currentTarget.style.transform = `perspective(1000px) rotateY(${dx / 20}deg) rotateX(${-dy / 20}deg) scale(1.02)`;
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
            }}>
              <span className="project-num">REV_{p.num}</span>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SKILLS
═══════════════════════════════════════════ */
const skillGroups = [
  { label: 'LAN_SPEC', items: ['JS', 'PYTHON', 'SQL'] },
  { label: 'FRAMEWORKS', items: ['DJANGO', 'REACT', 'FLASK'] },
  { label: 'DATABASE', items: ['POSTGRES', 'MONGODB'] },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader num="04" title="CRITICAL_SKILLS" />
      <div className="skills-grid">
        {skillGroups.map((g, i) => (
          <Reveal key={g.label} delay={i * 50} className="skill-group">
            <div className="skill-group-label">{g.label}</div>
            <div className="skill-pills">
              {g.items.map(item => <span key={item} className="skill-pill">{item}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════ */
function Contact() {
  const [state, setState] = useState({ name: '', email: '', msg: '' });
  const [sent, setSent] = useState(false);

  const handle = e => setState(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    window.location.href = `mailto:alwinjn10@gmail.com?subject=COMMS from ${state.name}&body=${encodeURIComponent(state.msg)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section">
      <SectionHeader num="05" title="ESTABLISH_COMMS" />
      <div className="contact-grid">
        <Reveal delay={100}>
          <h3 className="contact-heading">INITIATING LINK...</h3>
          <p className="contact-text">UPLINK AVAILABLE FOR CORPORATE CONTRACTS OR FREELANCE MISSION RECRUITMENT.</p>
          <div className="contact-details">
            <a href="mailto:alwinjn10@gmail.com" className="contact-detail">EMAIL: alwinjn10@gmail.com</a>
            <a href="tel:8129332648" className="contact-detail">UPLINK: +91 81 2933 2648</a>
            {/* FIXED LINKEDIN LINK BELOW */}
            <a
              href="https://www.linkedin.com/in/alwin-jomon-81b258837b"
              className="contact-detail"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              NET_LINK: LINKEDIN_PROFILE
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--cy-yellow)"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
          </div>
        </Reveal>

        <Reveal delay={200} className="contact-form-wrap">
          {sent ? <div className="contact-sent">UPLINK_SENT_SUCCESSFULLY</div> : (
            <form className="contact-form" onSubmit={submit}>
              <div className="form-group">
                <label>IDENTIFIER</label>
                <input name="name" type="text" placeholder="NAME..." value={state.name} onChange={handle} required />
              </div>
              <div className="form-group">
                <label>UPLINK_ADDR</label>
                <input name="email" type="email" placeholder="EMAIL..." value={state.email} onChange={handle} required />
              </div>
              <div className="form-group">
                <label>ENCRYPTED_MSG</label>
                <textarea name="msg" rows="5" placeholder="MESSAGE..." value={state.msg} onChange={handle} required />
              </div>
              <button type="submit" className="btn btn--primary">SEND_DATA</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <p>ALWIN JOMON // PORTFOLIO_v2.0 // © 2026</p>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <MatrixRain />
      <Overlays />
      <Cursor />
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
