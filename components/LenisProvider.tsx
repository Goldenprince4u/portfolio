"use client";

import { ReactLenis } from "lenis/react";  // ← This is the new import path
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Optional: Sync GSAP ScrollTrigger with Lenis (still works great)
    ScrollTrigger.defaults({ scroller: ".lenis" });
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,           // smoothness (higher = slower/more momentum)
        smoothWheel: true,
        smoothTouch: false,   // keep native touch on mobile
        wheelMultiplier: 0.9,
      }}
      className="lenis"
    >
      {children}
    </ReactLenis>
  );
}