import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { socialLinks } from "@/data/socials";
import { talita } from "@/data/talita";
import { SocialHighlightCards } from "@/components/ui/SocialHighlightCards";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <Image
            alt={talita.name}
            className="footer-logo"
            height={289}
            loading="eager"
            src="/images/Logo.png"
            unoptimized
            width={864}
          />
          <p>Psicóloga · CRP {talita.crp.value}</p>
          <p>Atendimento psicológico online em português, no Brasil e no exterior, com horário agendado no seu fuso.</p>
        </div>
        <nav aria-labelledby="footer-navigation" className="site-footer__navigation">
          <h2 id="footer-navigation">Navegação</h2>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__contacts">
          <h2>Contato</h2>
          <ul>
            <li>
              <a href={talita.contact.href ?? "#contato"}>
                WhatsApp · {talita.contact.displayPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${talita.contact.email}`}>{talita.contact.email}</a>
            </li>
          </ul>
          <SocialHighlightCards links={socialLinks} />
        </div>
      </div>
      <div className="site-footer__base">
        <span>Entre sentir e florescer</span>
        <Link href="/privacidade">Política de privacidade</Link>
      </div>
    </footer>
  );
}

