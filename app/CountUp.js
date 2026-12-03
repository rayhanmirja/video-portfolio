"use client";

import { useEffect, useRef, useState } from "react";

// Counts the number in a figure like "80K" up from zero once, after the hero has come in.
export default function CountUp({ value, delay = 1600 }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const [shown, setShown] = useState(value);
  const done = useRef(false);

  useEffect(() => {
    if (!match || done.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    done.current = true;
    const target = Number(match[1]);
    const suffix = match[2];
    setShown(`0${suffix}`);
    let raf;
    const start = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      const eased = 1 - Math.pow(1 - t, 4);
      setShown(`${Math.round(target * eased)}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <span aria-label={value}>{shown}</span>;
}
