import { Clock3, Globe2, MessagesSquare } from "lucide-react";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { abroad } from "@/data/abroad";

type AbroadSectionProps = {
  schedulingHref: string;
  whatsappHref: string | null;
};

const factIcons = [Globe2, Clock3, MessagesSquare] as const;

export function AbroadSection({ schedulingHref, whatsappHref }: AbroadSectionProps) {
  return (
    <section
      aria-labelledby="exterior-title"
      className="abroad-section"
      data-header-tone="light"
      id="exterior"
    >
      <div className="section-frame abroad-layout">
        <div className="abroad-intro" data-reveal>
          <p className="section-kicker">{abroad.kicker}</p>
          <h2 id="exterior-title">{abroad.title}</h2>
          <p>{abroad.lead}</p>
        </div>

        <ul className="abroad-facts" aria-label="Como funciona para quem mora fora" data-reveal>
          {abroad.facts.map((fact, index) => {
            const Icon = factIcons[index];
            return (
              <li key={fact.title}>
                <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
                <div>
                  <strong>{fact.title}</strong>
                  <span>{fact.detail}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="abroad-cards">
          {abroad.focusAreas.map((area, index) => (
            <article className="abroad-card" data-reveal key={area.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>

        <div className="abroad-actions" data-reveal>
          <MagneticLink href={schedulingHref}>Ver horários no meu fuso</MagneticLink>
          {whatsappHref ? (
            <MagneticLink href={whatsappHref} variant="text">
              Tirar dúvidas pelo WhatsApp
            </MagneticLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
