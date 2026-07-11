import { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Lenis from "lenis";
import ScrubCar from "./ScrubCar.jsx";
import VideoIntro from "./VideoIntro.jsx";
import { Spotlight } from "./Spotlight.jsx";

const EASE = [0.19, 1, 0.22, 1];
const rise = {
  hidden: { opacity: 0, y: 34 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: i * 0.08 },
  }),
};

function Logo({ size = 26 }) {
  const id = `lg-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="28" fill={`url(#${id})`} />
      <path d="M44 34h22a18 18 0 0 1 0 36H56v16H44V34zM56 46v12h9a6 6 0 0 0 0-12h-9z" fill="#fff" />
    </svg>
  );
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

function Reveal({ children, i = 0, className, as = "div", ...props }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      variants={rise}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-8%" }}
      {...props}
    >
      {children}
    </Component>
  );
}

function Cursor() {
  useEffect(() => {
    if (matchMedia("(pointer:coarse)").matches) return undefined;
    const cursor = document.querySelector(".cursor");
    if (!cursor) return undefined;

    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let currentX = x;
    let currentY = y;
    let frame;
    const interactive = "a,button,input,select,textarea,.case-card,.cap-row";
    const move = (event) => { x = event.clientX; y = event.clientY; };
    const over = (event) => event.target.closest?.(interactive) && cursor.classList.add("big");
    const out = (event) => event.target.closest?.(interactive) && cursor.classList.remove("big");
    const loop = () => {
      currentX += (x - currentX) * 0.2;
      currentY += (y - currentY) * 0.2;
      cursor.style.transform = `translate(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    loop();
    return () => {
      removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="cursor" aria-hidden="true" />;
}

function Stat({ target, suffix, label, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || !target) return undefined;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const progress = Math.min((now - start) / 1200, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <Reveal className="stat" i={i} ref={ref}>
      <div className="n">{target ? `${value}${suffix || ""}` : "Dubai"}</div>
      <div className="l">{label}</div>
    </Reveal>
  );
}

const PROMPT_DEMOS = [
  {
    id: "fashion",
    label: "Fashion",
    image: "/assets/img/show-fashion.jpg",
    prompt: "Editorial beauty portrait, violet edge light, tactile 90s magazine grain.",
    output: "12 campaign assets",
  },
  {
    id: "beauty",
    label: "Beauty",
    image: "/assets/img/show-beauty.jpg",
    prompt: "Macro skincare texture, liquid glass highlights, midnight luxury art direction.",
    output: "8 launch visuals",
  },
  {
    id: "product",
    label: "Product",
    image: "/assets/img/show-supplement.jpg",
    prompt: "Hero product shot, theatrical haze, obsidian set, premium violet rim light.",
    output: "Full product campaign",
  },
];

const CASE_STUDIES = [
  {
    client: "The Formula Performance",
    category: "Performance nutrition",
    title: "A full product campaign delivered in five days.",
    copy: "AI product photography, campaign films and a launch-ready content system — without booking a studio.",
    image: "/assets/img/show-supplement.jpg",
    facts: ["30 visuals", "4 films", "5 days"],
  },
  {
    client: "Sckare.",
    category: "Men's grooming",
    title: "A repeatable image system, not a one-off shoot.",
    copy: "A consistent prompt library and visual direction built to scale every future product launch.",
    image: "/assets/img/show-beauty.jpg",
    facts: ["50+ prompts", "Zero shoots", "Reusable system"],
  },
  {
    client: "Automotive campaign",
    category: "AI brand film",
    title: "One source photo became a cinematic film in 48 hours.",
    copy: "A complete moving campaign created from a single client asset — concept, art direction and final delivery.",
    image: "/assets/img/show-auto.jpg",
    facts: ["1 source image", "48 hours", "No crew"],
  },
];

const CAPABILITIES = [
  ["01", "AI Visual Direction", "Campaign concepts, product worlds and on-brand visual systems."],
  ["02", "AI Film Production", "Short-form, launch films and social cuts generated and human-refined."],
  ["03", "Creative Strategy", "Positioning, content architecture and ideas built around a business goal."],
  ["04", "Growth Systems", "Landing pages, automation and workflows that turn attention into demand."],
];

const PACKAGES = [
  {
    number: "01",
    name: "Campaign Sprint",
    tag: "For launches and moments",
    description: "A premium campaign built at AI speed — from the first creative route to final ready-to-run assets.",
    bullets: ["Creative concept and art direction", "12–20 campaign visuals", "2–4 films and social cutdowns", "Typical delivery in 5–10 days"],
  },
  {
    number: "02",
    name: "AI Creative Department",
    tag: "For always-on brands",
    description: "A senior creative partner that plans, produces and evolves your brand content every month.",
    bullets: ["Monthly creative strategy", "Consistent visual and video production", "Reusable prompt and brand systems", "One team, one fast workflow"],
  },
];

const TESTIMONIALS = [
  ["They delivered a full month of content in under a week. The visuals looked like a photoshoot we never had to book.", "F", "Founder", "The Formula Performance"],
  ["We replaced an entire production pipeline with prompts. Same quality, a fraction of the cost and time.", "S", "Brand Lead", "Sckare."],
  ["Promptd didn't just make content — they built the systems that run our marketing on autopilot.", "D", "Operations", "DISC Healthcare"],
];

function HeroStage() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="hero-stage"
      initial={{ opacity: 0, scale: 0.96, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
    >
      <div className="stage-top"><span>PROMPTD / LIVE OUTPUT</span><span className="live-dot">Rendering</span></div>
      <video autoPlay={!reduceMotion} muted loop playsInline preload="metadata" poster="/assets/img/show-hero.jpg" aria-label="PROMPTD AI campaign showreel">
        <source src="/assets/video/hero-lux.mp4" type="video/mp4" />
      </video>
      <div className="stage-shade" />
      <div className="stage-caption"><span>Luxury campaign system</span><strong>Concept → final assets</strong></div>
      <div className="floating-prompt">
        <div className="prompt-dots"><i /><i /><i /></div>
        <p><span>/imagine</span> cinematic luxury, violet atmosphere, campaign-grade finish...</p>
        <div className="prompt-progress"><span /></div>
      </div>
    </motion.div>
  );
}

function PromptLab() {
  const [activeId, setActiveId] = useState(PROMPT_DEMOS[0].id);
  const active = PROMPT_DEMOS.find((item) => item.id === activeId);
  return (
    <section className="lab sec" aria-labelledby="lab-title">
      <div className="sec-head">
        <div>
          <Reveal as="span" className="label">Prompt lab</Reveal>
          <Reveal as="h2" className="sec-title" id="lab-title" i={1}>See the system.<br />Not just the <em>result.</em></Reveal>
        </div>
        <Reveal as="p" className="sec-intro" i={2}>Choose a category and watch one precise creative direction become launch-ready content.</Reveal>
      </div>
      <Reveal className="lab-shell" i={1}>
        <div className="lab-controls" role="tablist" aria-label="Creative categories">
          {PROMPT_DEMOS.map((item) => (
            <button
              key={item.id}
              className={`lab-tab ${item.id === activeId ? "active" : ""}`}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="lab-grid">
          <div className="lab-copy">
            <span className="lab-kicker">Creative direction</span>
            <p className="lab-prompt"><span>/prompt</span> {active.prompt}</p>
            <div className="lab-output"><i /> Output ready <strong>{active.output}</strong></div>
            <div className="lab-meta"><span>Art-directed</span><span>Brand consistent</span><span>Ready to publish</span></div>
          </div>
          <motion.div className="lab-visual" key={active.id} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, ease: EASE }}>
            <img src={active.image} alt={`${active.label} AI campaign example`} loading="lazy" />
            <div className="lab-stamp">PROMPTD<br /><span>FINAL / 01</span></div>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

function CaseCard({ project, index }) {
  return (
    <Reveal className="case-card" i={index}>
      <div className="case-media">
        <img src={project.image} alt={`${project.client} campaign`} loading="lazy" />
        <span className="case-index">0{index + 1}</span>
      </div>
      <div className="case-body">
        <div className="case-kicker"><span>{project.category}</span><strong>{project.client}</strong></div>
        <h3>{project.title}</h3>
        <p>{project.copy}</p>
        <div className="case-facts">{project.facts.map((fact) => <span key={fact}>{fact}</span>)}</div>
      </div>
    </Reveal>
  );
}

function ContactForm() {
  return (
    <form className="project-form" name="project-inquiry" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="bot-field">
      <input type="hidden" name="form-name" value="project-inquiry" />
      <p className="hidden-field"><label>Do not fill this out: <input name="bot-field" /></label></p>
      <div className="form-row">
        <label><span>Name</span><input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
        <label><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="you@brand.com" required /></label>
      </div>
      <div className="form-row">
        <label><span>Brand</span><input name="company" type="text" autoComplete="organization" placeholder="Company or brand" required /></label>
        <label><span>Project type</span><select name="project-type" defaultValue=""><option value="" disabled>Select one</option><option>Campaign Sprint</option><option>AI Creative Department</option><option>AI consulting</option><option>Something else</option></select></label>
      </div>
      <label><span>What are you building?</span><textarea name="message" rows="4" placeholder="Tell us about the launch, challenge or result you need." required /></label>
      <div className="form-submit"><span>Replies usually within one business day.</span><button className="btn btn-w" type="submit">Start a project <Arrow /></button></div>
    </form>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis;
    let frame;
    const onNativeScroll = () => setScrolled(scrollY > 40);

    if (!reduceMotion) {
      lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      const loop = (time) => { lenis.raf(time); frame = requestAnimationFrame(loop); };
      frame = requestAnimationFrame(loop);
      lenis.on("scroll", ({ scroll }) => setScrolled(scroll > 40));
    } else {
      addEventListener("scroll", onNativeScroll, { passive: true });
    }

    return () => {
      lenis?.destroy();
      if (frame) cancelAnimationFrame(frame);
      removeEventListener("scroll", onNativeScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  const go = (event, id) => {
    event.preventDefault();
    setMenu(false);
    const element = document.querySelector(id);
    if (element && lenisRef.current) lenisRef.current.scrollTo(element, { offset: 0 });
    else element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <Cursor />

      {menu && (
        <div className="mm" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="x" type="button" aria-label="Close menu" onClick={() => setMenu(false)}>&#10005;</button>
          {[["#work", "Work"], ["#services", "Services"], ["#about", "About"], ["#contact", "Contact"]].map(([href, label]) => (
            <a key={href} href={href} onClick={(event) => go(event, href)}>{label}</a>
          ))}
        </div>
      )}

      <nav className={scrolled ? "scrolled" : ""} aria-label="Primary navigation">
        <a href="#top" className="n-logo" aria-label="PROMPTD AI home" onClick={(event) => go(event, "#top")}><Logo /><span className="n-name">PROMPTD AI</span></a>
        <div className="n-links">
          <a href="#work" onClick={(event) => go(event, "#work")}>Work</a>
          <a href="#services" onClick={(event) => go(event, "#services")}>Offers</a>
          <a href="#about" onClick={(event) => go(event, "#about")}>About</a>
          <a className="n-cta" href="#contact" onClick={(event) => go(event, "#contact")}>Start a project</a>
        </div>
        <button className="ham" type="button" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><span /><span /></button>
      </nav>

      <main id="main">
        <VideoIntro go={go} />
        <header className="hero">
          <Spotlight fill="#8B5CF6" />
          <div className="hero-grid">
            <div className="hero-inner">
              <motion.span className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}><span className="pdot" /> AI Creative Studio · Dubai</motion.span>
              <h1>
                <span className="line"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.05, ease: EASE, delay: 0.08 }}>Campaign-grade</motion.span></span>
                <span className="line"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.05, ease: EASE, delay: 0.18 }}><em>creativity.</em> In days.</motion.span></span>
              </h1>
              <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.42 }}>PROMPTD turns AI into your creative department — strategy, visuals, films and growth systems delivered without production delay.</motion.p>
              <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.54 }}>
                <a className="btn btn-w" href="#work" onClick={(event) => go(event, "#work")}>Explore client results <Arrow /></a>
                <a className="btn btn-o" href="#contact" onClick={(event) => go(event, "#contact")}>Get a free creative concept</a>
              </motion.div>
              <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.72 }}><span>50+ campaigns</span><span>5-day average delivery</span><span>UAE + Europe</span></motion.div>
            </div>
            <HeroStage />
          </div>
          <div className="hero-foot"><div className="trust">Trusted by ambitious teams<div className="logos">{["FORMULA", "SCKARE.", "DISC", "SPS", "MUSCADIN"].map((brand) => <span key={brand}>{brand}</span>)}</div></div><div className="scrollcue">Scroll <span className="bar" /></div></div>
        </header>

        <div className="mq-wrap" aria-hidden="true"><div className="mq">{Array.from({ length: 2 }).map((_, index) => <span key={index}>AI Visuals<b>·</b>Brand Films<b>·</b>Campaign Systems<b>·</b>Creative Strategy<b>·</b>Automation<b>·</b></span>)}</div></div>

        <PromptLab />

        <section className="sec work" id="work">
          <div className="sec-head">
            <div><Reveal as="span" className="label">Selected work</Reveal><Reveal as="h2" className="sec-title" i={1}>Real brands.<br />Real <em>deliverables.</em></Reveal></div>
            <Reveal as="p" className="sec-intro" i={2}>Beautiful output is the baseline. The real advantage is getting an entire campaign system to market while the idea is still relevant.</Reveal>
          </div>
          <div className="case-grid">{CASE_STUDIES.map((project, index) => <CaseCard key={project.client} project={project} index={index} />)}</div>
        </section>

        <ScrubCar />

        <section className="sec offers" id="services">
          <div className="sec-head">
            <div><Reveal as="span" className="label">How we work</Reveal><Reveal as="h2" className="sec-title" i={1}>Two ways to move<br /><em>faster.</em></Reveal></div>
            <Reveal as="p" className="sec-intro" i={2}>Choose a focused launch sprint or plug in a complete AI creative department.</Reveal>
          </div>
          <div className="package-grid">
            {PACKAGES.map((item, index) => (
              <Reveal className={`package-card ${index === 1 ? "featured" : ""}`} key={item.name} i={index}>
                <div className="package-top"><span>{item.number}</span><em>{item.tag}</em></div>
                <h3>{item.name}</h3><p>{item.description}</p>
                <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <a href="#contact" onClick={(event) => go(event, "#contact")}>Discuss this offer <Arrow /></a>
              </Reveal>
            ))}
          </div>
          <div className="cap-list">
            {CAPABILITIES.map(([number, title, copy], index) => <Reveal className="cap-row" key={number} i={index % 2}><span>{number}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}
          </div>
        </section>

        <section className="sec" id="about">
          <Reveal as="span" className="label">About</Reveal>
          <div className="about-grid">
            <Reveal as="h2" className="statement" i={1}>Not another production agency. Your <em>AI-native creative partner</em> — combining human taste with tools most teams are still learning.</Reveal>
            <div className="stats"><Stat target={50} suffix="+" label="Campaigns delivered" i={0} /><Stat target={10} suffix="+" label="Brands served" i={1} /><Stat target={5} suffix=" days" label="Average delivery" i={2} /><Stat target={0} label="Based in" i={3} /></div>
          </div>
        </section>

        <section className="sec proof" aria-labelledby="proof-title">
          <div className="sec-head"><div><Reveal as="span" className="label">Client perspective</Reveal><Reveal as="h2" className="sec-title" id="proof-title" i={1}>Brands move faster<br />with <em>us.</em></Reveal></div></div>
          <div className="tst-grid">{TESTIMONIALS.map(([quote, avatar, name, role], index) => <Reveal className="tst" key={role} i={index}><q>{quote}</q><div className="by"><div className="av">{avatar}</div><div><div className="nm">{name}</div><div className="rl">{role}</div></div></div></Reveal>)}</div>
        </section>

        <section className="contact sec" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-grid">
            <div className="contact-copy"><Reveal as="span" className="label">Start a project</Reveal><Reveal as="h2" i={1}>Your next campaign<br />starts with <em>one brief.</em></Reveal><Reveal as="p" i={2}>Tell us what you are launching. We will come back with a clear creative route — no bloated pitch deck, no production maze.</Reveal><Reveal className="contact-details" i={3}><a href="mailto:hello@promptd.me">hello@promptd.me</a><span>Dubai · Europe · Worldwide</span></Reveal></div>
            <Reveal i={2}><ContactForm /></Reveal>
          </div>
        </section>
      </main>

      <footer>
        <a href="#top" className="n-logo" onClick={(event) => go(event, "#top")}><Logo size={20} /><span className="footer-brand">PROMPTD AI</span></a>
        <span className="copy">© 2026 PROMPTD AI FZ-LLC · Dubai</span>
        <div className="fl"><a href="mailto:hello@promptd.me">Email</a><a href="https://instagram.com/promptdai" target="_blank" rel="noopener noreferrer">Instagram</a></div>
      </footer>
    </MotionConfig>
  );
}
