import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CarScroll() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1.14]);
  const vy = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const t1op = useTransform(scrollYProgress, [0.06, 0.26], [0, 1]);
  const t1y = useTransform(scrollYProgress, [0.06, 0.26], [60, 0]);
  const t2op = useTransform(scrollYProgress, [0.46, 0.66], [0, 1]);
  const t2y = useTransform(scrollYProgress, [0.46, 0.66], [50, 0]);
  const tagop = useTransform(scrollYProgress, [0.02, 0.18], [0, 1]);

  return (
    <section className="carscroll" ref={ref}>
      <div className="cs-sticky">
        <motion.div className="cs-media" style={{ scale }}>
          <motion.video style={{ y: vy }} autoPlay muted loop playsInline poster="/assets/img/show-auto.jpg">
            <source src="/assets/video/auto.mp4" type="video/mp4" />
          </motion.video>
          <div className="cs-vig" />
        </motion.div>
        <div className="cs-text">
          <motion.div className="cs-tag" style={{ opacity: tagop }}>Automotive · Brand film</motion.div>
          <motion.h2 style={{ opacity: t1op, y: t1y }}>A campaign shot that<br />never needed a <em>camera.</em></motion.h2>
          <motion.p style={{ opacity: t2op, y: t2y }}>Built from one real photo of the client's GT3 RS — relit in Dubai, animated, and delivered in 48 hours. No set. No crew. Just a prompt.</motion.p>
        </div>
      </div>
    </section>
  );
}
