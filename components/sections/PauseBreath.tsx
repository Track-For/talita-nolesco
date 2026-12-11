"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";

const TITLE = "Dar espaço ao que ainda não tem nome";

export function PauseBreath() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-pause-word]", root.current);
        gsap.fromTo(
          words,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: root.current,
              start: "top 70%",
              end: "center 45%",
              scrub: 0.5,
            },
          },
        );
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section
      aria-labelledby="pause-title"
      className="pause-section"
      data-header-tone="dark"
      ref={root}
    >
      <div className="pause-breath" aria-hidden="true">
        <span className="pause-breath__ring pause-breath__ring--outer" />
        <span className="pause-breath__ring pause-breath__ring--middle" />
        <span className="pause-breath__core" />
      </div>

      <div className="pause-section__content">
        <p>Uma pausa entre capítulos</p>
        <h2 id="pause-title" aria-label={TITLE}>
          {TITLE.split(" ").map((word, index) => (
            <span aria-hidden="true" data-pause-word key={`${word}-${index}`}>
              {word}{" "}
            </span>
          ))}
        </h2>
        <p>
          Nem tudo precisa ser compreendido de uma vez. Nossa escuta também
          pode começar pelo que ainda parece difícil de dizer
        </p>
        <p className="pause-breath__cue" aria-hidden="true">
          <span className="pause-breath__cue-in">inspire</span>
          <span className="pause-breath__cue-out">expire</span>
        </p>
      </div>
    </section>
  );
}
