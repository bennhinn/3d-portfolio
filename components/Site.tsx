"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { measure, pick, vars, type Fit, type Size } from "../lib/fit";

const pages = { desktop: dynamic(() => import("./desktop")), phone: dynamic(() => import("./phone")) };
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Chooses the desktop or the phone page and keeps it fitted to the window. */
export default function Site({ size: first }: { size: Size }) {
  const [size, setSize] = useState(first);
  const fit = useRef<Fit>(first === "phone" ? measure(first, 390, 844) : measure(first, 1440, 810));
  const page = useRef<{ refit: () => void }>(null);

  useBeforePaint(() => {
    const root = document.documentElement;
    const place = () => {
      const next = pick(window.innerWidth, window.innerHeight);
      Object.assign(fit.current, measure(next, window.innerWidth, window.innerHeight));
      const all = vars(fit.current);
      for (const name in all) root.style.setProperty(name, all[name]);
      setSize(next);
      root.classList.remove("wait");
      page.current?.refit();
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  const Page = pages[size];
  return (
    <main className="view">
      <Page key={size} fit={fit.current} hold={page} />
    </main>
  );
}
