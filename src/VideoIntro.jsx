import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Arrow = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>);

export default function VideoIntro({ go }) {
  const ref = useRef(null);
  const vref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    let raf = 0;
    const apply = (p) => {
      if (!v.duration || isNaN(v.duration)) return;
      const t = Math.max(0, Math.min(v.duration - 0.05, p * v.duration));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { try { v.currentTime = t; } catch { /* seek before metadata */ } });
    };
    const unsub = scrollYProgress.on("change", apply);
    const onMeta = () => apply(scrollYProgress.get());
    v.addEventListener("loadedmetadata", onMeta);
    return () => { unsub(); v.removeEventListener("loadedmetadata", onMeta); cancelAnimationFrame(raf); };
  }, [scrollYProgress]);

  const brandOp = useTransform(scrollYProgress, [0, 0.06, 0.2], [1, 1, 0]);
  const hintOp = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const ctaOp = useTransform(scrollYProgress, [0.86, 0.96], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.86, 0.96], [30, 0]);

  return (
    <section className="vintro" ref={ref} id="top">
      <div className="vintro-sticky">
        <video ref={vref} muted playsInline preload="auto" poster="/assets/img/intro-poster.jpg">
          <source src="/assets/video/intro.mp4" type="video/mp4" />
        </video>
        <div className="vintro-vig" />
        <motion.div className="vintro-brand" style={{ opacity: brandOp }}>
          <span className="pdot" /> PROMPTD AI · AI Creative Studio · Dubai
        </motion.div>
        <motion.div className="vintro-hint" style={{ opacity: hintOp }}>
          <span>Scroll to enter</span><span className="bar" />
        </motion.div>
        <motion.div className="vintro-cta" style={{ opacity: ctaOp, y: ctaY }}>
          <a className="btn btn-w" href="#work" onClick={(e) => go(e, "#work")}><span>See the work</span> <Arrow /></a>
          <a className="btn btn-o" href="#contact" onClick={(e) => go(e, "#contact")}>Book a free call</a>
        </motion.div>
      </div>
    </section>
  );
}
