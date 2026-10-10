"use client";

import { useRef } from "react";
import { CHO_PHEP_DONG, gsap, useGSAP } from "./dungCu";

// React Bits' CountUp idea, minus the extra animation library: 0 → den when it scrolls into view
export default function DemSo({ den, hauTo = "" }: { den: number; hauTo?: string }) {
  const o = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CHO_PHEP_DONG, () => {
        const dem = { so: 0 };
        gsap.to(dem, {
          so: den,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: o.current, start: "top 92%", once: true },
          onUpdate: () => {
            if (o.current) o.current.textContent = Math.round(dem.so) + hauTo;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: o },
  );

  // server sends the real number, so no-JS readers and crawlers still get it
  return (
    <span ref={o}>
      {den}
      {hauTo}
    </span>
  );
}
