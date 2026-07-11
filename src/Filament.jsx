import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

/* A luminous violet thread that draws itself as you scroll, weaving through
   every section. Anchors = [data-fil] elements inside the zone; each becomes
   a node that lights up when the comet head passes it. */

function FilNode({ pt, t, p }) {
  const t0 = Math.max(0, t - 0.045);
  const op = useTransform(p, [t0, t], [0, 1]);
  const halo = useTransform(p, [t0, t, Math.min(1, t + 0.06)], [0, 1, 0.45]);
  return (
    <g>
      <motion.circle cx={pt.x} cy={pt.y} r="16" className="fil-halo" style={{ opacity: halo }} />
      <motion.circle cx={pt.x} cy={pt.y} r="7" className="fil-ring" style={{ opacity: op }} />
      <motion.circle cx={pt.x} cy={pt.y} r="3.2" className="fil-dot" style={{ opacity: op }} />
    </g>
  );
}
function FilLabel({ pt, t, p }) {
  const t0 = Math.max(0, t - 0.045);
  const op = useTransform(p, [t0, t], [0, 1]);
  const y = useTransform(p, [t0, t], [14, 0]);
  return (
    <motion.div className="fil-label" style={{ left: pt.x, top: pt.y, opacity: op, y }}>
      {pt.label}
    </motion.div>
  );
}

export default function Filament({ zoneRef }) {
  const pathRef = useRef(null);
  const [geo, setGeo] = useState(null);
  const [total, setTotal] = useState(0);
  const { scrollYProgress } = useScroll({ target: zoneRef, offset: ["start 0.72", "end 0.8"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    let raf;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const zr = zone.getBoundingClientRect();
        const w = zone.clientWidth, h = zone.scrollHeight;
        const pts = Array.from(zone.querySelectorAll("[data-fil]"))
          .map((m) => {
            const r = m.getBoundingClientRect();
            return { y: r.top - zr.top + r.height / 2, label: m.getAttribute("data-fil") };
          })
          .sort((a, b) => a.y - b.y)
          .map((pt, i) => ({ ...pt, x: w / 2 + (i % 2 === 0 ? 1 : -1) * w * 0.355 }));
        const all = [{ x: w / 2, y: 6 }, ...pts, { x: w / 2, y: h - 6 }];
        let d = `M ${all[0].x} ${all[0].y}`;
        for (let i = 1; i < all.length; i++) {
          const a = all[i - 1], b = all[i];
          const c = Math.max(90, (b.y - a.y) * 0.48);
          d += ` C ${a.x} ${a.y + c}, ${b.x} ${b.y - c}, ${b.x} ${b.y}`;
        }
        setGeo({ w, h, d, pts });
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(zone);
    addEventListener("resize", measure);
    return () => { ro.disconnect(); removeEventListener("resize", measure); cancelAnimationFrame(raf); };
  }, [zoneRef]);

  useEffect(() => {
    if (pathRef.current && geo) setTotal(pathRef.current.getTotalLength());
  }, [geo]);

  const dash = useTransform(p, (v) => (total ? total * (1 - v) : 0));
  const cx = useMotionValue(0), cy = useMotionValue(0);
  const cometOp = useTransform(p, [0, 0.012, 0.985, 1], [0, 1, 1, 0]);
  useMotionValueEvent(p, "change", (v) => {
    const el = pathRef.current;
    if (!el || !total) return;
    const pt = el.getPointAtLength(Math.max(0, Math.min(total, v * total)));
    cx.set(pt.x); cy.set(pt.y);
  });

  if (!geo) return null;
  return (
    <div className="fil-layer" style={{ height: geo.h }} aria-hidden="true">
      <svg width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} fill="none">
        <defs>
          <linearGradient id="filg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.h}>
            <stop offset="0" stopColor="#A78BFA" />
            <stop offset="0.45" stopColor="#7C3AED" />
            <stop offset="0.8" stopColor="#6D28D9" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <filter id="filblur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        {/* faint rail showing the journey ahead */}
        <path d={geo.d} className="fil-rail" />
        <g style={{ visibility: total ? "visible" : "hidden" }}>
          <motion.path ref={pathRef} d={geo.d} className="fil-glow" stroke="url(#filg)" filter="url(#filblur)"
            strokeDasharray={total || 1} style={{ strokeDashoffset: dash }} />
          <motion.path d={geo.d} className="fil-core" stroke="url(#filg)"
            strokeDasharray={total || 1} style={{ strokeDashoffset: dash }} />
          {geo.pts.map((pt, i) => <FilNode key={i} pt={pt} t={pt.y / geo.h} p={p} />)}
          <motion.g style={{ x: cx, y: cy, opacity: cometOp }}>
            <circle r="11" className="fil-comet-glow" />
            <circle r="4" className="fil-comet" />
          </motion.g>
        </g>
      </svg>
      {geo.pts.map((pt, i) => <FilLabel key={i} pt={pt} t={pt.y / geo.h} p={p} />)}
    </div>
  );
}
