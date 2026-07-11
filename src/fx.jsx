import { useEffect, useRef, useState } from "react";
import {
  motion, useAnimationFrame, useInView, useMotionValue, useScroll,
  useSpring, useTransform, useVelocity,
} from "framer-motion";

// eslint-disable-next-line react-refresh/only-export-components
export const EASE = [0.19, 1, 0.22, 1];

/* ---------- brand marks ---------- */
export function Logo({ size = 26 }) {
  const id = "lg" + size;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#4C1D95" /></linearGradient></defs>
      <rect x="6" y="6" width="108" height="108" rx="28" fill={`url(#${id})`} />
      <path d="M44 34h22a18 18 0 0 1 0 36H56v16H44V34zM56 46v12h9a6 6 0 0 0 0-12h-9z" fill="#fff" />
    </svg>
  );
}
export const Arrow = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

/* ---------- reveal primitives ---------- */
const rise = {
  hidden: { opacity: 0, y: 44 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay: i * 0.09 } }),
};
export function Reveal({ children, i = 0, className, as = "div", ...p }) {
  const M = motion[as] || motion.div;
  return (
    <M className={className} variants={rise} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-8%" }} {...p}>
      {children}
    </M>
  );
}

/* Word-mask headline reveal. lines = [[{t:"word", em?:true}, …], …]
   In-view state lives on the container — a per-word whileInView never
   fires for fully-clipped words, so each word animates from props. */
const W_HID = { y: "112%", rotate: 4 };
export function WordsIn({ lines, as = "h2", className, delay = 0, stagger = 0.05 }) {
  const M = motion[as] || motion.h2;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });
  let n = 0;
  return (
    <M ref={ref} className={className}>
      {lines.map((line, li) => (
        <span className="wl" key={li}>
          {line.map((w, wi) => {
            const d = delay + n++ * stagger;
            return (
              <span className="wm" key={wi}>
                <motion.span
                  className={"ww" + (w.em ? " em" : "")}
                  initial={W_HID}
                  animate={inView ? { y: 0, rotate: 0 } : W_HID}
                  transition={{ duration: 1.15, ease: EASE, delay: d }}
                >{w.t}</motion.span>
                {" "}
              </span>
            );
          })}
        </span>
      ))}
    </M>
  );
}

/* Per-character cascade — the heavy artillery, for the hero only.
   `play` gates the run (e.g. until the intro film lifts). */
const C_HID = { y: "118%", rotate: 8 };
export function CharsIn({ lines, as = "h1", className, play = true, delay = 0, stagger = 0.024 }) {
  const M = motion[as] || motion.h1;
  let n = 0;
  return (
    <M className={className}>
      {lines.map((line, li) => (
        <span className="wl" key={li}>
          {line.map((w, wi) => (
            <span className="wm cm" key={wi}>
              {[...w.t].map((ch, ci) => {
                const d = delay + n++ * stagger;
                return (
                  <motion.span
                    key={ci}
                    className={"cc" + (w.em ? " em" : "")}
                    initial={C_HID}
                    animate={play ? { y: 0, rotate: 0 } : C_HID}
                    transition={{ duration: 1.05, ease: EASE, delay: d }}
                  >{ch}</motion.span>
                );
              })}
              {" "}
            </span>
          ))}
        </span>
      ))}
    </M>
  );
}

/* Scroll-scrubbed word highlight — words light up as you scroll. "*word*" = violet */
function ScrubWord({ p, range, w, em }) {
  const o = useTransform(p, range, [0.13, 1]);
  return <motion.span className={em ? "sw em" : "sw"} style={{ opacity: o }}>{w}&nbsp;</motion.span>;
}
export function ScrubWords({ text, className, as = "p" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.4"] });
  const words = text.split(" ");
  const M = motion[as] || motion.p;
  return (
    <M ref={ref} className={className}>
      {words.map((raw, i) => {
        const em = raw.startsWith("*") && raw.endsWith("*");
        const w = em ? raw.slice(1, -1) : raw;
        return <ScrubWord key={i} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.6) / words.length)]} w={w} em={em} />;
      })}
    </M>
  );
}

/* ---------- magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.32, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.4 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} className={className} style={{ x: sx, y: sy, display: "inline-block" }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.div>
  );
}

/* ---------- custom cursor: cyan dot + trailing ring + context label ---------- */
export function Cursor() {
  useEffect(() => {
    if (matchMedia("(pointer:coarse)").matches) return;
    const dot = document.querySelector(".cur-dot");
    const ring = document.querySelector(".cur-ring");
    const lab = document.querySelector(".cur-ring .lab");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf;
    const mm = (e) => {
      x = e.clientX; y = e.clientY;
      if (dot) dot.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    };
    const over = (e) => {
      const t = e.target.closest && e.target.closest("[data-cursor],a,button,.btn");
      if (!t) return;
      const v = t.getAttribute && t.getAttribute("data-cursor");
      if (v) { ring.classList.add("view"); lab.textContent = v; }
      else ring.classList.add("big");
    };
    const out = (e) => {
      const t = e.target.closest && e.target.closest("[data-cursor],a,button,.btn");
      if (!t) return;
      ring.classList.remove("view", "big"); lab.textContent = "";
    };
    addEventListener("mousemove", mm, { passive: true });
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (ring) ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      removeEventListener("mousemove", mm);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (<><div className="cur-dot" /><div className="cur-ring"><span className="lab" /></div></>);
}

/* ---------- velocity-reactive marquee ---------- */
const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };
export function VeloMarquee({ children, baseVelocity = -1.1, className }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const sv = useSpring(v, { damping: 50, stiffness: 380 });
  const vf = useTransform(sv, [0, 1200], [0, 4], { clamp: false });
  const skew = useTransform(sv, [-1200, 1200], [-8, 8]);
  const dir = useRef(1);
  useAnimationFrame((t, delta) => {
    let move = baseVelocity * (delta / 16);
    const f = vf.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    baseX.set(wrap(-25, 0, baseX.get() + move));
  });
  const x = useTransform(baseX, (val) => `${val}%`);
  return (
    <div className={"vmq " + (className || "")}>
      <motion.div className="vmq-track" style={{ x, skewX: skew }}>
        {[0, 1, 2, 3].map((k) => <span className="vmq-chunk" key={k}>{children}</span>)}
      </motion.div>
    </div>
  );
}

/* ---------- counting stat ---------- */
export function Stat({ target, suffix, label, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-18%" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !target) return;
    const s = performance.now();
    const step = (now) => {
      const p = Math.min((now - s) / 1500, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);
  return (
    <Reveal className="stat" i={i} ref={ref}>
      <div className="n">{target ? <>{n}<span className="sfx">{suffix || ""}</span></> : "Dubai"}</div>
      <div className="l">{label}</div>
    </Reveal>
  );
}
