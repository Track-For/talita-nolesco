"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import talitaPensante from "@/public/images/optimized/talita-pensante-hq.webp";

const panels = [
  {
    title: "Quando a saudade pesa",
    text: "Para quem sente falta da família, dos amigos e do jeito de casa, e às vezes se sente dividida entre dois lugares",
  },
  {
    title: "Quando a adaptação cansa",
    text: "Para conversar sobre língua, trabalho, burocracia e a sensação de recomeçar do zero em outro país",
  },
  {
    title: "Quando a solidão e a ansiedade aparecem",
    text: "Para quem está longe da rede de apoio e precisa de um espaço só seu para falar de preocupações e sobrecarga",
  },
  {
    title: "Quando as relações mudam",
    text: "Para elaborar o que muda no casal, na maternidade e nos vínculos com quem ficou no Brasil, sem fórmulas simples",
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

