import { animate } from "framer-motion";
import { useEffect, useState } from "react";

export function CountUp({ value, className = "" }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const ctrl = animate(0, value, {
      duration: 1.85,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setN(Math.round(latest)),
    });
    return () => ctrl.stop();
  }, [value]);

  return <span className={className}>{n}</span>;
}
