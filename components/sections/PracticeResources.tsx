import { CalendarDays, ExternalLink, ListChecks } from "lucide-react";

type PracticeResourcesProps = {
  temperamentTestHref: string;
};

export function PracticeResources({
  temperamentTestHref,
}: PracticeResourcesProps) {
  return (
    <section
      className="resources-section"
      data-chapter-index="11"
      data-chapter-label="Recursos"
      data-header-tone="light"
    >
      <div className="section-frame resources-layout">
        <div className="resources-intro">
          <p className="section-kicker">Recursos e próximos passos</p>
          <h2>Continue no seu ritmo</h2>
          <p>
            Aqui você encontra um material de autoconhecimento e pode falar comigo sobre o atendimento online.
          </p>
        </div>

        <div className="resources-links">
          <a
            href={temperamentTestHref}
            rel="noreferrer"
            target="_blank"
          >
            <span className="resources-link__icon" aria-hidden="true">
              <ListChecks strokeWidth={1.55} />
            </span>
            <span>
              <strong>Teste de temperamento</strong>
              <small>
                Material externo de autoconhecimento. Não substitui uma
                avaliação psicológica.
              </small>
            </span>
            <ExternalLink aria-hidden="true" strokeWidth={1.55} />
          </a>

          <a
            href="#contato"
          >
            <span className="resources-link__icon" aria-hidden="true">
              <CalendarDays strokeWidth={1.55} />
            </span>
            <span>
              <strong>Informações sobre o atendimento</strong>
              <small>Converse comigo sobre o atendimento e o pagamento</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
