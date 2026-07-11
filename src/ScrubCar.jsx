import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrubCar() {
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

  const introOp = useTransform(scrollYProgress, [0, 0.12, 0.28, 0.4], [1, 1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.4], [0, -40]);
  const endOp = useTransform(scrollYProgress, [0.6, 0.78], [0, 1]);
  const endY = useTransform(scrollYProgress, [0.6, 0.78], [50, 0]);
  const hintOp = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section className="scrub" ref={ref} data-fil="03 · Becomes films">
      <div className="scrub-sticky">
        <video ref={vref} muted playsInline preload="auto" poster="/assets/img/show-auto.jpg">
          <source src="/assets/video/auto-drive.mp4" type="video/mp4" />
          <source src="/assets/video/auto.mp4" type="video/mp4" />
        </video>
        <div className="scrub-vig" />
        <motion.div className="scrub-cap top" style={{ opacity: introOp, y: introY }}>
          <div className="cs-tag">Automotive · Brand film</div>
          <h2>Scroll to <em>drive.</em></h2>
        </motion.div>
        <motion.div className="scrub-hint" style={{ opacity: hintOp }}>↓ keep scrolling</motion.div>
        <motion.div className="scrub-cap bot" style={{ opacity: endOp, y: endY }}>
          <h2>One photo of the client's car.<br />A <em>cinematic film</em>, in 48 hours.</h2>
          <p>No set. No crew. No camera. Just a prompt.</p>
        </motion.div>
      </div>
    </section>
  );
}
