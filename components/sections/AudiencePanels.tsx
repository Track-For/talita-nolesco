"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import talitaPensante from "@/public/images/optimized/talita-pensante-hq.webp";

const panels = [
  {
    title: "Quando a ansiedade toma conta",
    text: "Para quem vive com a cabeça acelerada, com preocupações que não param e com o corpo sempre em alerta.",
  },
  {
    title: "Quando o desânimo se instala",
    text: "Para quem perdeu a vontade, sente um vazio difícil de explicar ou percebe que a tristeza tem ficado por mais tempo.",
  },
  {
    title: "Quando as relações pesam",
    text: "Para falar dos conflitos no casal, na família e nas amizades, e dos padrões que se repetem nas suas relações.",
  },
  {
    title: "Quando a autoestima fica frágil",
    text: "Para quem se cobra demais, se compara o tempo todo ou tem dificuldade de reconhecer o próprio valor.",
  },
] as const;

export function AudiencePanels() {
  const [active, setActive] = useState(0);

  return (
    <div className="audience-layout">
      <div
        className="audience-panels"
        style={{ "--active-panel": active } as CSSProperties}
      >
        {panels.map((panel, index) => (
          <button
            aria-pressed={active === index}
            className="audience-panel"
            data-active={active === index}
            key={panel.title}
            onClick={() => setActive(index)}
            type="button"
          >
            <span className="audience-panel__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="audience-panel__copy">
              <strong>{panel.title}</strong>
              <span>
                <span>{panel.text}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <figure
        className="audience-portrait"
        data-active={active}
        data-image-reveal="from-right"
        data-parallax
      >
        <Image
          alt="Talita em um ambiente de atendimento, em momento de reflexão"
          fill
          placeholder="blur"
          quality={90}
          sizes="(max-width: 900px) 100vw, 42vw"
          src={talitaPensante}
        />
        <span
          aria-hidden="true"
          className="image-curtain image-curtain--from-right"
          data-image-curtain
        />
        <div className="audience-portrait__shape" aria-hidden="true" />
      </figure>
    </div>
  );
}

