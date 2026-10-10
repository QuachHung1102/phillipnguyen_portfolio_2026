"use client";

import { useRef } from "react";
import { CHO_PHEP_DONG, gsap, useGSAP } from "./dungCu";

type ThuocTinh = React.ComponentProps<"div"> & {
  khoangCach?: number;
  // slide in from the side instead of from below
  ngang?: boolean;
  tre?: number;
};

// React Bits' AnimatedContent, on a diet: panel slides in once when you scroll to it
export default function HienDan({ children, className = "", khoangCach = 48, ngang = false, tre = 0, ...conLai }: ThuocTinh) {
  const khung = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CHO_PHEP_DONG, () => {
        gsap.fromTo(
          khung.current,
          { [ngang ? "x" : "y"]: khoangCach, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            delay: tre,
            ease: "power3.out",
            // transforms left behind would trap fixed children, wipe them
            clearProps: "transform",
            scrollTrigger: { trigger: khung.current, start: "top 90%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: khung },
  );

  return (
    <div ref={khung} className={`cho-hien ${className}`} {...conLai}>
      {children}
    </div>
  );
}
