import { CookiePreferences } from "@/components/CookieConsent";
import Link from "next/link";
import type { Metadata } from "next";
import { allowIndexing, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade | Talita F. Nolasco",
  description:
    "Como a psicóloga Talita F. Nolasco trata os dados de quem entra em contato pelo site.",
  ...(site.url && { alternates: { canonical: "/privacidade" } }),
  robots: { index: false, follow: allowIndexing },
  openGraph: null,
  twitter: null,
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link className="legal-page__back" href="/">
        Voltar ao início
      </Link>
      <article>
        <p className="section-kicker">Privacidade</p>
        <h1>Como trato seus dados neste site.</h1>
        <h2>Cookies e anúncios</h2>
        <p>
          Se você aceitar, o site carrega o Google Tag Manager para medir visitas
          e o desempenho dos anúncios. Se recusar, você pode continuar navegando
          sem carregar essa ferramenta.
        </p>
        <p>
          Sua escolha fica salva neste navegador até você mudar a preferência
          ou limpar os dados do site.
        </p>
        <CookiePreferences />
        <h2>Contato profissional</h2>
        <p>
          O formulário de contato funciona apenas no seu navegador. As informações
          preenchidas não são enviadas nem armazenadas pelo site. Ao continuar,
          elas são inseridas em uma mensagem no WhatsApp para revisão e envio pela
          própria pessoa.
        </p>
        <p>
          O tratamento de dados realizado depois da abertura do WhatsApp está
          sujeito aos termos e às práticas de privacidade desse serviço e ao
          meu atendimento profissional.
        </p>
        <h2>Publicação</h2>
        <p>
          Antes da publicação, preciso revisar este texto e definir como vou
          receber solicitações relacionadas a dados pessoais. Também preciso
          registrar a data da última atualização.
        </p>
        <p className="validation-note">
          Texto provisório. Revisar requisitos de privacidade e proteção de dados
          com orientação adequada antes de disponibilizar o site ao público.
        </p>
      </article>
    </main>
  );
}

