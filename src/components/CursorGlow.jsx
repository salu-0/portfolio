import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Soft cursor-follow glow (fine pointer only; respects reduced motion).
 */
export function CursorGlow() {
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const sx = useSpring(x, { stiffness: 280, damping: 32, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 280, damping: 32, mass: 0.35 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine || mq.matches) return;

    function move(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(true);
    }
    function leave() {
      setActive(false);
    }
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!active) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[min(42vw,420px)] w-[min(42vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/15 blur-[100px] mix-blend-screen"
      style={{ left: sx, top: sy }}
      aria-hidden
    />
  );
}
