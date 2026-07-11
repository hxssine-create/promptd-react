import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Lenis from "lenis";
import GlassP from "./GlassP.jsx";
import ScrubCar from "./ScrubCar.jsx";
import VideoIntro from "./VideoIntro.jsx";
import { Spotlight } from "./Spotlight.jsx";
import { SplineScene } from "./SplineScene.jsx";

const EASE = [0.19, 1, 0.22, 1];
const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: i * 0.1 } }),
};

function Logo({ size = 26 }) {
  const id = "lg" + size;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#4C1D95" /></linearGradient></defs>
      <rect x="6" y="6" width="108" height="108" rx="28" fill={`url(#${id})`} />
      <path d="M44 34h22a18 18 0 0 1 0 36H56v16H44V34zM56 46v12h9a6 6 0 0 0 0-12h-9z" fill="#fff" />
    </svg>
  );
}
const Arrow = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>);

function Reveal({ children, i = 0, className, as = "div", ...p }) {
  const M = motion[as] || motion.div;
  return <M className={className} variants={rise} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-8%" }} {...p}>{children}</M>;
}

function Cursor() {
  useEffect(() => {
    if (matchMedia("(pointer:coarse)").matches) return;
    const c = document.querySelector(".cursor");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf;
    const mm = (e) => { x = e.clientX; y = e.clientY; };
    const sel = "a,button,.btn,.tile,.feature,.hcard,.svc-row";
    const over = (e) => { if (e.target.closest && e.target.closest(sel)) c.classList.add("big"); };
    const out = (e) => { if (e.target.closest && e.target.closest(sel)) c.classList.remove("big"); };
    addEventListener("mousemove", mm); document.addEventListener("mouseover", over); document.addEventListener("mouseout", out);
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; if (c) c.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) translate(-50%,-50%)`; raf = requestAnimationFrame(loop); };
    loop();
    return () => { removeEventListener("mousemove", mm); document.removeEventListener("mouseover", over); document.removeEventListener("mouseout", out); cancelAnimationFrame(raf); };
  }, []);
  return <div className="cursor" />;
}

function Stat({ target, suffix, label, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !target) return;
    const s = performance.now();
    const step = (now) => { const p = Math.min((now - s) / 1400, 1); setN(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [inView, target]);
  return (
    <Reveal className="stat" i={i} ref={ref}>
      <div className="n">{target ? n + (suffix || "") : "Dubai"}</div>
      <div className="l">{label}</div>
    </Reveal>
  );
}

const SERVICES = [
  ["01", "AI Visual Content", "Product shots, lifestyle, social posts — generated and art-directed. 8–15 ready-to-publish visuals a month."],
  ["02", "AI Video Production", "Short-form reels, product clips, brand films. AI-generated, human-refined. Your brand in motion."],
  ["03", "Creative Strategy", "Content calendars, positioning, campaign concepts. We think before we create."],
  ["04", "Marketing Automation", "Lead capture, email, CRM flows, chatbots. Systems that nurture and convert while you sleep."],
  ["05", "AI Consulting", "We audit your workflow, find the opportunities, and build your AI roadmap."],
  ["06", "Web & Landing Pages", "High-converting sites and funnels. Built for aesthetics and performance. Live in 2 weeks."],
];
const GALLERY = [
  ["/assets/img/show-fashion.jpg", "Fashion · Editorial", "Campaign faces, conjured."],
  ["/assets/img/show-beauty.jpg", "Beauty · Product", "Macro that sells the texture."],
  ["/assets/img/show-supplement.jpg", "Product · Advertising", "Hero shots without the studio."],
  ["/assets/img/show-interior.jpg", "Architecture · Lifestyle", "Spaces, dressed in light."],
];
const TST = [
  ["They delivered a full month of content in under a week. The visuals looked like a photoshoot we never had to book.", "F", "Founder", "The Formula Performance"],
  ["We replaced an entire production pipeline with prompts. Same quality, a fraction of the cost and time.", "S", "Brand Lead", "Sckare."],
  ["Promptd didn't just make content — they built the systems that run our marketing on autopilot.", "D", "Operations", "DISC Healthcare"],
];

function Feature() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <div className="feature" ref={ref}>
      <div className="media"><motion.video style={{ y }} autoPlay muted loop playsInline poster="/assets/img/show-auto.jpg"><source src="/assets/video/auto.mp4" type="video/mp4" /></motion.video></div>
      <div className="cap">
        <div><div className="tag">Automotive · Brand film</div><h3>A campaign shot that never needed a camera.</h3></div>
        <p className="meta">Cinematic AI film for a Dubai automotive client — concept to delivery in 48 hours.</p>
      </div>
    </div>
  );
}

function HGallery() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const calc = () => { const t = trackRef.current; if (t) setDist(Math.max(0, t.scrollWidth - innerWidth + 40)); };
    calc(); addEventListener("resize", calc); return () => removeEventListener("resize", calc);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  return (
    <section className="hgal" ref={ref}>
      <div className="sticky">
        <motion.div className="track" ref={trackRef} style={{ x }}>
          {GALLERY.map(([img, tag, t], k) => (
            <div className="hcard" key={k}>
              <img src={img} alt={t} />
              <div className="cap"><div className="tag">{tag}</div><h3>{t}</h3></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Tile({ img, tag, title, kind }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <Reveal className={"stile " + kind} ref={ref}>
      <div className="smedia"><motion.img style={{ y }} src={img} alt={title} /></div>
      <div className="scap"><span className="cs-tag">{tag}</span><h3>{title}</h3></div>
    </Reveal>
  );
}
function ShowcaseGrid() {
  return (
    <section className="showcase" style={{ paddingTop: 0 }}>
      <div className="sgrid">
        <Tile img="/assets/img/show-fashion.jpg" tag="Fashion · Editorial" title="Campaign faces, conjured." kind="portrait" />
        <Tile img="/assets/img/show-beauty.jpg" tag="Beauty · Product" title="Macro that sells the texture." kind="portrait" />
        <Tile img="/assets/img/show-supplement.jpg" tag="Product · Advertising" title="Hero shots without the studio." kind="land" />
        <Tile img="/assets/img/show-interior.jpg" tag="Architecture · Lifestyle" title="Spaces, dressed in light." kind="land" />
      </div>
    </section>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const scrollRef = useRef(0);
  const lenisRef = useRef(null);
  const heroRef = useRef(null);

  const updateHeroProgress = () => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    scrollRef.current = Math.max(0, Math.min(-r.top / innerHeight + 1, 1));
  };

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let lenis, raf, onS;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      window.lenis = lenis;
      const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      lenis.on("scroll", ({ scroll }) => { setScrolled(scroll > 40); updateHeroProgress(); });
    } else {
      onS = () => { setScrolled(scrollY > 40); updateHeroProgress(); };
      addEventListener("scroll", onS, { passive: true });
    }
    const t = setTimeout(() => setLoaded(true), 850);
    return () => { if (lenis) lenis.destroy(); if (raf) cancelAnimationFrame(raf); if (onS) removeEventListener("scroll", onS); clearTimeout(t); };
  }, []);

  const go = (e, id) => {
    e.preventDefault(); setMenu(false);
    const el = document.querySelector(id);
    if (el && lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0 });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="grain" />
      <Cursor />
      <div className={"loader" + (loaded ? " done" : "")}><Logo size={54} /><p>PROMPTD AI</p></div>

      {menu && (
        <div className="mm">
          <div className="x" onClick={() => setMenu(false)}>&#10005;</div>
          {[["#work", "Work"], ["#services", "Services"], ["#about", "About"], ["#contact", "Contact"]].map(([h, l]) => (
            <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>
          ))}
        </div>
      )}

      <nav className={scrolled ? "scrolled" : ""}>
        <a href="#top" className="n-logo" onClick={(e) => go(e, "#top")}><Logo /><span className="n-name">PROMPTD AI</span></a>
        <div className="n-links">
          <a href="#work" onClick={(e) => go(e, "#work")}>Work</a>
          <a href="#services" onClick={(e) => go(e, "#services")}>Services</a>
          <a href="#about" onClick={(e) => go(e, "#about")}>About</a>
          <a className="n-cta" href="#contact" onClick={(e) => go(e, "#contact")}>Book a call</a>
        </div>
        <div className="ham" onClick={() => setMenu(true)}><span /><span /><span /></div>
      </nav>

      <VideoIntro go={go} />

      <header className="hero" ref={heroRef}>
        <GlassP scrollRef={scrollRef} />
        <Spotlight fill="#8B5CF6" />
        <div className="hero-inner">
          <Reveal as="span" className="eyebrow" i={1}><span className="pdot" /> AI Creative Studio · Dubai</Reveal>
          <h1>
            <span className="line"><motion.span style={{ display: "block" }} initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 1.1, ease: EASE, delay: 0.05 }}>We turn prompts</motion.span></span>
            <span className="line"><motion.span style={{ display: "block" }} initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 1.1, ease: EASE, delay: 0.17 }}>into <em>campaigns.</em></motion.span></span>
          </h1>
          <Reveal as="p" className="hero-sub" i={3}>We're the AI creative studio behind brands that look a tier above their budget. Cinematic visuals, films, and systems — generated, art-directed, and delivered in days, not weeks.</Reveal>
          <Reveal className="hero-cta" i={4}>
            <a className="btn btn-w" href="#work" onClick={(e) => go(e, "#work")}><span>See the work</span> <Arrow /></a>
            <a className="btn btn-o" href="#contact" onClick={(e) => go(e, "#contact")}>Book a free call</a>
          </Reveal>
        </div>
        <div className="hero-foot">
          <Reveal className="trust" i={5}>Trusted by brands across UAE &amp; Europe
            <div className="logos">{["FORMULA", "SCKARE.", "DISC", "SPS", "MUSCADIN"].map((b) => <span key={b}>{b}</span>)}</div>
          </Reveal>
          <div className="scrollcue">Scroll <span className="bar" /></div>
        </div>
      </header>

      <div className="mq-wrap"><div className="mq">{Array.from({ length: 2 }).map((_, k) => (
        <span key={k}>AI Visuals<b>·</b>Brand Films<b>·</b>Social Content<b>·</b>Automation<b>·</b>Creative Strategy<b>·</b>Web<b>·</b></span>
      ))}</div></div>

      <section className="spline-sec">
        <div className="spline-card">
          <Spotlight fill="#22D3EE" />
          <div className="left">
            <span className="spline-badge">Interactive 3D · powered by Spline</span>
            <h2>Bring your brand to life in 3D.</h2>
            <p>Real-time interactive scenes — product configurators, hero objects, immersive demos your visitors can drag and explore right in the browser.</p>
            <p className="spline-note">Demo scene (placeholder) — swap for your own branded Spline scene anytime.</p>
          </div>
          <div className="right">
            <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="spline-canvas" />
          </div>
        </div>
      </section>

      <section className="showcase" id="work">
        <div className="sec-head">
          <div><Reveal as="span" className="label">Selected work</Reveal><Reveal as="h2" className="sec-title" i={1}>What a prompt<br />can <em>become.</em></Reveal></div>
          <Reveal as="p" className="sec-intro" i={2}>No stock. No photoshoots. Every frame below was generated and art-directed by us — for real brands, in days.</Reveal>
        </div>
      </section>

      <ScrubCar />

      <ShowcaseGrid />

      <section className="sec" id="services">
        <div className="sec-head">
          <div><Reveal as="span" className="label">What we do</Reveal><Reveal as="h2" className="sec-title" i={1}>A full creative<br />department, on <em>prompt.</em></Reveal></div>
          <Reveal as="p" className="sec-intro" i={2}>You run the business. We handle the visuals, the films, the strategy, and the systems that make it all run on autopilot.</Reveal>
        </div>
        <div className="svc-list">
          {SERVICES.map(([num, h, p], k) => (
            <Reveal className="svc-row" key={num} i={k % 3}>
              <span className="num">{num}</span><h3>{h}</h3><p>{p}</p><span className="arr">&#8594;</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec" id="about">
        <Reveal as="span" className="label">About</Reveal>
        <div className="about-grid" style={{ marginTop: 40 }}>
          <Reveal as="h2" className="statement" i={1}>We're not another agency. We're your <em>AI creative department</em> — one small team in Dubai, powered by the tools most agencies don't understand yet.</Reveal>
          <div className="stats">
            <Stat target={50} suffix="+" label="AI campaigns delivered" i={0} />
            <Stat target={10} suffix="+" label="Brands served" i={1} />
            <Stat target={5} suffix=" days" label="Average delivery" i={2} />
            <Stat target={0} label="Based in" i={3} />
          </div>
        </div>
      </section>

      <section className="sec" id="proof" style={{ paddingTop: 0 }}>
        <div className="sec-head"><div><Reveal as="span" className="label">What clients say</Reveal><Reveal as="h2" className="sec-title" i={1}>Brands move faster<br />with <em>us.</em></Reveal></div></div>
        <div className="tst-grid">
          {TST.map(([q, av, nm, rl], k) => (
            <Reveal className="tst" key={k} i={k}>
              <q>{q}</q>
              <div className="by"><div className="av">{av}</div><div><div className="nm">{nm}</div><div className="rl">{rl}</div></div></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="cta-bg"><video autoPlay muted loop playsInline poster="/assets/img/show-hero.jpg"><source src="/assets/video/hero-lux.mp4" type="video/mp4" /></video></div>
        <div className="cta-in">
          <Reveal as="h2">Your next campaign<br />starts with <em>one message.</em></Reveal>
          <Reveal as="p" i={1}>Tell us about your brand. We'll show you what AI can do for it. No commitment, no pitch deck — just a conversation.</Reveal>
          <Reveal className="cta-btns" i={2}>
            <a className="btn btn-w" href="mailto:hello@promptd.me"><span>hello@promptd.me</span> <Arrow /></a>
            <a className="btn btn-o" href="https://instagram.com/promptdai" target="_blank" rel="noopener">@promptdai</a>
          </Reveal>
          <Reveal as="form" className="cta-form" i={3} name="project-inquiry" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="bot-field">
            <input type="hidden" name="form-name" value="project-inquiry" />
            <p className="hp"><input name="bot-field" tabIndex="-1" autoComplete="off" /></p>
            <div className="cf-row">
              <input name="name" type="text" placeholder="Your name" required />
              <input name="email" type="email" placeholder="Email" required />
            </div>
            <input name="company" type="text" placeholder="Brand / company (optional)" />
            <textarea name="message" rows="4" placeholder="Tell us about your project…" required />
            <button className="btn btn-w cf-submit" type="submit"><span>Send the brief</span> <Arrow /></button>
            <div className="cf-note">Replies within 24h · no pitch deck needed</div>
          </Reveal>
        </div>
      </section>

      <footer>
        <a href="#top" className="n-logo" onClick={(e) => go(e, "#top")}><Logo size={20} /><span style={{ fontFamily: "var(--brand)", fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>PROMPTD AI</span></a>
        <span className="copy">© 2026 PROMPTD AI FZ-LLC · Dubai</span>
        <div className="fl"><a href="https://instagram.com/promptdai" target="_blank" rel="noopener">Instagram</a><a href="#">LinkedIn</a><a href="#">X</a></div>
      </footer>
    </>
  );
}
