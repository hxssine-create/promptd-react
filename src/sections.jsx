import { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Arrow, Logo, Magnetic, Reveal, ScrubWords, Stat, VeloMarquee, WordsIn } from "./fx.jsx";
import { SplineScene } from "./SplineScene.jsx";

/* ================= MARQUEE ================= */
export function Marquee() {
  return (
    <VeloMarquee baseVelocity={-1.1}>
      {["AI Visuals", "Brand Films", "Social Content", "Automation", "Creative Strategy", "Web"].map((t, i) => (
        <span className={"mq-it" + (i % 2 ? " ghost" : "")} key={t}>{t}<i>✦</i></span>
      ))}
    </VeloMarquee>
  );
}

/* ================= SPLINE 3D ================= */
export function SplineSec() {
  return (
    <section className="spline-sec">
      <Reveal className="spline-card" data-fil="01 · One prompt in">
        <div className="left">
          <span className="chip cyan">Interactive 3D — drag it</span>
          <h2>Your brand,<br />in <em>three dimensions.</em></h2>
          <p>Real-time scenes your visitors can grab, spin and explore — product configurators, hero objects, immersive demos. Right in the browser.</p>
        </div>
        <div className="right" data-cursor="DRAG">
          <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="spline-canvas" />
        </div>
      </Reveal>
    </section>
  );
}

/* ================= WORK / SHOWCASE ================= */
const WORK = [
  { img: "/assets/img/show-fashion.jpg", tag: "Fashion · Editorial", t: "Campaign faces, conjured.", k: "wa" },
  { img: "/assets/img/show-beauty.jpg", tag: "Beauty · Product", t: "Macro that sells the texture.", k: "wb" },
  { img: "/assets/img/show-supplement.jpg", tag: "Product · Advertising", t: "Hero shots without the studio.", k: "wc" },
  { img: "/assets/img/show-interior.jpg", tag: "Architecture · Lifestyle", t: "Spaces, dressed in light.", k: "wd" },
];
function WorkTile({ w, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <Reveal className={"wtile " + w.k} i={i % 2} ref={ref} data-cursor="VIEW">
      <div className="wmedia"><motion.img style={{ y }} src={w.img} alt={w.t} loading="lazy" /></div>
      <div className="wcap">
        <span className="chip">{w.tag}</span>
        <h3>{w.t}</h3>
      </div>
      <span className="widx">{String(i + 1).padStart(2, "0")}</span>
    </Reveal>
  );
}
function WorkFeature() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04]);
  const outerScale = useTransform(scrollYProgress, [0, 0.32], [0.93, 1]);
  return (
    <motion.div className="wfeat" ref={ref} style={{ scale: outerScale }} data-cursor="PLAY" data-fil="02 · Becomes visuals">
      <div className="wmedia">
        <motion.video style={{ y, scale }} autoPlay muted loop playsInline poster="/assets/img/show-auto.jpg">
          <source src="/assets/video/auto.mp4" type="video/mp4" />
        </motion.video>
      </div>
      <div className="wcap">
        <span className="chip">Automotive · Brand film</span>
        <h3>A campaign shot that never<br />needed a camera.</h3>
      </div>
      <div className="wmeta">Concept to delivery — 48 hours.</div>
    </motion.div>
  );
}
export function Showcase() {
  return (
    <section className="work" id="work">
      <div className="sec-head">
        <div>
          <Reveal as="span" className="label">Selected work</Reveal>
          <WordsIn as="h2" className="sec-title" lines={[[{ t: "What" }, { t: "a" }, { t: "prompt" }], [{ t: "can" }, { t: "become.", em: true }]]} />
        </div>
        <Reveal as="p" className="sec-intro" i={2}>No stock. No photoshoots. Every frame below was generated and art-directed by us — for real brands, in days.</Reveal>
      </div>
      <WorkFeature />
      <div className="wgrid">
        {WORK.map((w, i) => <WorkTile w={w} i={i} key={w.k} />)}
      </div>
    </section>
  );
}

/* ================= SERVICES (cursor-following preview) ================= */
const SERVICES = [
  ["01", "AI Visual Content", "Product shots, lifestyle, social posts — generated and art-directed. 8–15 ready-to-publish visuals a month.", "/assets/img/show-beauty.jpg"],
  ["02", "AI Video Production", "Short-form reels, product clips, brand films. AI-generated, human-refined. Your brand in motion.", "/assets/img/show-auto.jpg"],
  ["03", "Creative Strategy", "Content calendars, positioning, campaign concepts. We think before we create.", "/assets/img/show-fashion.jpg"],
  ["04", "Marketing Automation", "Lead capture, email, CRM flows, chatbots. Systems that nurture and convert while you sleep.", "/assets/img/show-hero.jpg"],
  ["05", "AI Consulting", "We audit your workflow, find the opportunities, and build your AI roadmap.", "/assets/img/show-supplement.jpg"],
  ["06", "Web & Landing Pages", "High-converting sites and funnels. Built for aesthetics and performance. Live in 2 weeks.", "/assets/img/show-interior.jpg"],
];
export function Services() {
  const [hov, setHov] = useState(-1);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const rot = useSpring(useTransform(sx, [0, innerWidth || 1400], [-5, 5]), { stiffness: 120, damping: 20 });
  const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
  return (
    <section className="sec" id="services" onMouseMove={move} data-fil="04 · Becomes systems">
      <div className="sec-head">
        <div>
          <Reveal as="span" className="label">What we do</Reveal>
          <WordsIn as="h2" className="sec-title" lines={[[{ t: "A" }, { t: "full" }, { t: "creative" }, { t: "department," }], [{ t: "on" }, { t: "prompt.", em: true }]]} />
        </div>
        <Reveal as="p" className="sec-intro" i={2}>You run the business. We handle the visuals, the films, the strategy, and the systems that make it all run on autopilot.</Reveal>
      </div>
      <div className="svc-list" onMouseLeave={() => setHov(-1)}>
        {SERVICES.map(([num, h, p], k) => (
          <Reveal className={"svc-row" + (hov === k ? " on" : "")} key={num} i={k % 3} onMouseEnter={() => setHov(k)}>
            <span className="num">{num}</span>
            <h3>{h}</h3>
            <p>{p}</p>
            <span className="arr"><Arrow s={18} /></span>
          </Reveal>
        ))}
        <motion.div className={"svc-peek" + (hov >= 0 ? " show" : "")} style={{ x: sx, y: sy, rotate: rot }}>
          {SERVICES.map(([num, , , img], k) => (
            <img key={num} src={img} alt="" className={hov === k ? "on" : ""} loading="lazy" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */
export function About() {
  return (
    <section className="sec about" id="about" data-fil="05 · Becomes your team">
      <Reveal as="span" className="label">About</Reveal>
      <ScrubWords
        as="h2"
        className="statement"
        text="We're not another agency. We're your *AI* *creative* *department* — one small team in Dubai, powered by the tools most agencies *don't* *understand* *yet.*"
      />
      <div className="stats">
        <Stat target={50} suffix="+" label="AI campaigns delivered" i={0} />
        <Stat target={10} suffix="+" label="Brands served" i={1} />
        <Stat target={5} suffix="d" label="Average delivery" i={2} />
        <Stat target={0} label="Based in" i={3} />
      </div>
    </section>
  );
}

/* ================= TESTIMONIALS ================= */
const TST = [
  ["They delivered a full month of content in under a week. The visuals looked like a photoshoot we never had to book.", "F", "Founder", "The Formula Performance"],
  ["We replaced an entire production pipeline with prompts. Same quality, a fraction of the cost and time.", "S", "Brand Lead", "Sckare."],
  ["Promptd didn't just make content — they built the systems that run our marketing on autopilot.", "D", "Operations", "DISC Healthcare"],
];
export function Testimonials() {
  return (
    <section className="sec" id="proof" style={{ paddingTop: 0 }} data-fil="06 · Becomes results">
      <div className="sec-head">
        <div>
          <Reveal as="span" className="label">What clients say</Reveal>
          <WordsIn as="h2" className="sec-title" lines={[[{ t: "Brands" }, { t: "move" }, { t: "faster" }], [{ t: "with" }, { t: "us.", em: true }]]} />
        </div>
      </div>
      <div className="tst-grid">
        {TST.map(([q, av, nm, rl], k) => (
          <Reveal className="tst" key={k} i={k}>
            <span className="qmark">“</span>
            <q>{q}</q>
            <div className="by">
              <div className="av">{av}</div>
              <div><div className="nm">{nm}</div><div className="rl">{rl}</div></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= CTA ================= */
export function Cta() {
  return (
    <section className="cta" id="contact">
      <div className="cta-bg">
        <video autoPlay muted loop playsInline poster="/assets/img/show-hero.jpg"><source src="/assets/video/hero-lux.mp4" type="video/mp4" /></video>
      </div>
      <div className="cta-in">
        <Reveal as="span" className="chip cyan" style={{ marginBottom: 28 }}>Now booking — July</Reveal>
        <WordsIn as="h2" lines={[[{ t: "Your" }, { t: "next" }, { t: "campaign" }], [{ t: "starts" }, { t: "with" }, { t: "one" }, { t: "message.", em: true }]]} />
        <Reveal as="p" i={1}>Tell us about your brand. We'll show you what AI can do for it. No commitment, no pitch deck — just a conversation.</Reveal>
        <Reveal className="cta-btns" i={2}>
          <Magnetic><a className="btn btn-w btn-xl" href="mailto:hello@promptd.me"><span>hello@promptd.me</span> <Arrow /></a></Magnetic>
          <Magnetic><a className="btn btn-o" href="https://instagram.com/promptdai" target="_blank" rel="noopener">@promptdai</a></Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
export function Footer({ go }) {
  return (
    <footer>
      <div className="f-top">
        <a href="#top" className="n-logo" onClick={(e) => go(e, "#top")}><Logo size={22} /><span className="n-name">PROMPTD AI</span></a>
        <div className="f-links">
          {[["#work", "Work"], ["#services", "Services"], ["#about", "About"], ["#contact", "Contact"]].map(([h, l]) => (
            <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>
          ))}
        </div>
        <div className="f-soc">
          <a href="https://instagram.com/promptdai" target="_blank" rel="noopener">Instagram</a>
          <a href="#">LinkedIn</a><a href="#">X</a>
        </div>
      </div>
      <div className="f-mark" aria-hidden="true">PROMPTD</div>
      <div className="f-bot">
        <span>© 2026 PROMPTD AI FZ-LLC · Dubai</span>
        <span className="f-tag">Stop creating content. Start prompting it.</span>
      </div>
    </footer>
  );
}
