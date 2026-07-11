import { useEffect, useRef, useState } from "react";

/* Cold open — the intro film plays by itself full-screen the moment the
   loader lifts, then the whole panel launches upward to reveal the hero.
   Skippable by click / wheel / key / swipe; auto-advances when the film ends. */
export default function CinematicIntro({ onDone }) {
  const vref = useRef(null);
  const doneRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setLeaving(true);
      setTimeout(onDone, 1050);
    };
    const v = vref.current;
    v.play().catch(() => {});
    const onTime = () => v.duration && setProg(v.currentTime / v.duration);
    const onEnd = () => finish();
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    const fallback = setTimeout(finish, 11000);
    const skip = () => finish();
    addEventListener("wheel", skip, { passive: true });
    addEventListener("touchmove", skip, { passive: true });
    addEventListener("keydown", skip);
    return () => {
      clearTimeout(fallback);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
      removeEventListener("wheel", skip);
      removeEventListener("touchmove", skip);
      removeEventListener("keydown", skip);
    };
  }, [onDone]);

  return (
    <div className={"cintro" + (leaving ? " leave" : "")} onClick={() => { if (!doneRef.current) { doneRef.current = true; setLeaving(true); setTimeout(onDone, 1050); } }}>
      <video ref={vref} muted playsInline preload="auto" poster="/assets/img/intro-poster.jpg">
        <source src="/assets/video/intro.mp4" type="video/mp4" />
      </video>
      <div className="cintro-vig" />
      <div className="cintro-brand"><span className="pdot" /> PROMPTD AI · AI CREATIVE STUDIO · DUBAI</div>
      <div className="cintro-skip">Skip <span className="k">click</span></div>
      <div className="cintro-prog"><span style={{ transform: `scaleX(${prog})` }} /></div>
    </div>
  );
}
