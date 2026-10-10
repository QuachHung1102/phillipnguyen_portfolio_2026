"use client";

import { useRef } from "react";
import { CHO_PHEP_DONG, gsap, SplitText, useGSAP } from "./dungCu";

type ThuocTinh = {
  chu: string;
  className?: string;
  // stamp word by word instead of letter by letter
  theoTu?: boolean;
};

// React Bits' SplitText, manga edition: letters get stamped onto the page
export default function ChuTach({ chu, className = "", theoTu = false }: ThuocTinh) {
  const dong = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CHO_PHEP_DONG, () => {
        const tach = SplitText.create(dong.current, { type: theoTu ? "words" : "words,chars" });
        gsap.set(dong.current, { visibility: "visible" });
        gsap.from(theoTu ? tach.words : tach.chars, {
          yPercent: 50,
          scale: 1.5,
          rotate: -8,
          opacity: 0,
          duration: 0.45,
          ease: "back.out(2.2)",
          stagger: theoTu ? 0.09 : 0.04,
          scrollTrigger: { trigger: dong.current, start: "top 92%", once: true },
          // splitting kills kerning, so glue the text back when the show is over
          onComplete: () => tach.revert(),
        });
      });
      return () => mm.revert();
    },
    { scope: dong },
  );

  return (
    <span ref={dong} className={`cho-hien block ${className}`}>
      {chu}
    </span>
  );
}
