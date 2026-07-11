import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionTemplate, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import CinematicIntro from "./CinematicIntro.jsx";
import Filament from "./Filament.jsx";
import ScrubCar from "./ScrubCar.jsx";
import { Arrow, CharsIn, Cursor, EASE, Logo, Magnetic } from "./fx.jsx";
import { About, Cta, Footer, Marquee, Services, Showcase, SplineSec, Testimonials } from "./sections.jsx";

/* ---------- loader: counter + curtain ---------- */
function Loader({ done }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const s = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - s) / 1100, 1);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 2.4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className={"loader" + (done ? " done" : "")}>
      <div className="l-in">
        <Logo size={52} />
        <p>PROMPTD AI</p>
        <div className="l-bar"><span style={{ width: n + "%" }} /></div>
      </div>
      <div className="l-count">{n}</div>
    </div>
  );
}

/* ---------- nav ---------- */
function Nav({ go, openMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  useEffect(() => {
    let last = 0;
    const on = () => {
      const yy = window.lenis ? window.lenis.scroll : scrollY;
      setScrolled(yy > 40);
      setHidden(yy > last && yy > innerHeight * 0.8);
      last = yy;
    };
    if (window.lenis) { window.lenis.on("scroll", on); return () => window.lenis && window.lenis.off("scroll", on); }
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={(scrolled ? "scrolled" : "") + (hidden ? " hide" : "")}>
      <motion.span className="n-prog" style={{ scaleX: prog }} />
      <a href="#top" className="n-logo" onClick={(e) => go(e, "#top")}><Logo /><span className="n-name">PROMPTD AI</span></a>
      <div className="n-links">
        {[["#work", "Work"], ["#services", "Services"], ["#about", "About"]].map(([h, l]) => (
          <a key={h} href={h} onClick={(e) => go(e, h)} className="n-a"><span className="fl"><i>{l}</i><i>{l}</i></span></a>
        ))}
        <Magnetic strength={0.25}><a className="n-cta" href="#contact" onClick={(e) => go(e, "#contact")}>Book a call</a></Magnetic>
      </div>
      <div className="ham" onClick={openMenu}><span /><span /></div>
    </nav>
  );
}

/* ---------- fullscreen menu ---------- */
function Menu({ close, go }) {
  const links = [["#work", "Work", "01"], ["#services", "Services", "02"], ["#about", "About", "03"], ["#contact", "Contact", "04"]];
  return (
    <motion.div className="mm" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: EASE }}>
      <div className="x" onClick={close}>✕</div>
      <div className="mm-links">
        {links.map(([h, l, n], i) => (
          <motion.a key={h} href={h} onClick={(e) => { go(e, h); close(); }}
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.07 }}>
            <span className="mn">{n}</span>{l}
          </motion.a>
        ))}
      </div>
      <motion.div className="mm-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <a href="mailto:hello@promptd.me">hello@promptd.me</a>
        <span>Dubai · Europe</span>
      </motion.div>
    </motion.div>
  );
}

/* ---------- hero: floating work cards, mouse + scroll reactive ---------- */
const FLOATS = [
  { img: "/assets/img/show-fashion.jpg", tag: "Fashion", cls: "fa", depth: 26, drift: -60 },
  { img: "/assets/img/show-beauty.jpg", tag: "Beauty", cls: "fb", depth: -18, drift: -110 },
  { img: "/assets/img/show-auto.jpg", tag: "Automotive", cls: "fc", depth: 36, drift: -160 },
];
function Float({ f, mx, my, sp, i, play }) {
  const x = useTransform(mx, (v) => v * f.depth);
  const y = useTransform([my, sp], ([m, s]) => m * f.depth + s * f.drift);
  return (
    <motion.div className={"hf " + f.cls} style={{ x, y }}
      initial={{ opacity: 0, scale: 0.7, rotate: 0, filter: "blur(10px)" }}
      animate={play
        ? { opacity: 1, scale: 1, rotate: i === 1 ? -7 : i === 2 ? -3 : 5, filter: "blur(0px)" }
        : { opacity: 0, scale: 0.7, rotate: 0, filter: "blur(10px)" }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.55 + i * 0.16 }}>
      <img src={f.img} alt="" loading="eager" />
      <span className="hf-tag">{f.tag} — AI generated</span>
    </motion.div>
  );
}
const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  show: (d) => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay: d } }),
};
function Hero({ go, play }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const gx = useMotionValue(-600), gy = useMotionValue(-600);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const sgx = useSpring(gx, { stiffness: 120, damping: 24 });
  const sgy = useSpring(gy, { stiffness: 120, damping: 24 });
  const glow = useMotionTemplate`radial-gradient(440px at ${sgx}px ${sgy}px, rgba(124,58,237,.16), transparent 70%)`;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const move = (e) => {
    mx.set((e.clientX / innerWidth - 0.5) * 2);
    my.set((e.clientY / innerHeight - 0.5) * 2);
    const r = ref.current.getBoundingClientRect();
    gx.set(e.clientX - r.left); gy.set(e.clientY - r.top);
  };
  const anim = play ? "show" : "hidden";
  return (
    <header className="hero" id="top" ref={ref} onMouseMove={move}>
      <div className="aura a1" /><div className="aura a2" />
      <motion.div className="hero-glow" style={{ background: glow }} />
      <div className="hfloats">
        {FLOATS.map((f, i) => <Float f={f} mx={smx} my={smy} sp={scrollYProgress} i={i} play={play} key={f.cls} />)}
      </div>
      <div className="hero-inner">
        <motion.span className="eyebrow" variants={fadeUp} custom={0.15} initial="hidden" animate={anim}><span className="pdot" /> AI Creative Studio · Dubai</motion.span>
        <CharsIn as="h1" play={play} delay={0.25}
          lines={[
            [{ t: "We" }, { t: "turn" }, { t: "prompts" }],
            [{ t: "into" }, { t: "campaigns.", em: true }],
          ]} />
        <motion.p className="hero-sub" variants={fadeUp} custom={0.75} initial="hidden" animate={anim}>The AI creative studio behind brands that look a tier above their budget. Cinematic visuals, films and systems — delivered in days, not weeks.</motion.p>
        <motion.div className="hero-cta" variants={fadeUp} custom={0.9} initial="hidden" animate={anim}>
          <Magnetic><a className="btn btn-w" href="#work" onClick={(e) => go(e, "#work")}><span>See the work</span> <Arrow /></a></Magnetic>
          <Magnetic><a className="btn btn-o" href="#contact" onClick={(e) => go(e, "#contact")}>Book a free call</a></Magnetic>
        </motion.div>
      </div>
      <div className="hero-foot">
        <motion.div className="trust" variants={fadeUp} custom={1.1} initial="hidden" animate={anim}>Trusted by brands across UAE &amp; Europe
          <div className="logos">{["FORMULA", "SCKARE.", "DISC", "SPS", "MUSCADIN"].map((b) => <span key={b}>{b}</span>)}</div>
        </motion.div>
        <div className="scrollcue">Scroll <span className="bar" /></div>
      </div>
    </header>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [introDone, setIntroDone] = useState(() =>
    sessionStorage.getItem("pd_intro") === "1" || matchMedia("(prefers-reduced-motion:reduce)").matches
  );
  const lenisRef = useRef(null);
  const filZoneRef = useRef(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let lenis, raf;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      window.lenis = lenis;
      const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const t = setTimeout(() => setLoaded(true), 950);
    return () => { if (lenis) { lenis.destroy(); window.lenis = null; } if (raf) cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    if (menu || !introDone) l.stop(); else l.start();
  }, [menu, introDone]);

  const finishIntro = () => {
    sessionStorage.setItem("pd_intro", "1");
    scrollTo(0, 0);
    setIntroDone(true);
  };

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
      <Loader done={loaded} />
      <AnimatePresence>{menu && <Menu close={() => setMenu(false)} go={go} />}</AnimatePresence>
      <Nav go={go} openMenu={() => setMenu(true)} />

      {!introDone && <CinematicIntro onDone={finishIntro} />}
      <Hero go={go} play={introDone} />
      <div className="fil-zone" ref={filZoneRef}>
        <Filament zoneRef={filZoneRef} />
        <Marquee />
        <SplineSec />
        <Showcase />
        <ScrubCar />
        <Services />
        <About />
        <Testimonials />
      </div>
      <Cta />
      <Footer go={go} />
    </>
  );
}
