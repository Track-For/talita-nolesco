"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import "./cookies.css";

type Choice = "granted" | "denied";
const key = "cookie-consent-v1";
let choice: Choice | null | undefined;
const listeners = new Set<() => void>();

function readChoice() {
  if (choice !== undefined) return choice;
  try {
    const saved = localStorage.getItem(key);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function choose(value: Choice) {
  const revoke = readChoice() === "granted" && value === "denied";
  choice = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // A escolha vale apenas durante esta visita.
  }
  if (revoke) {
    // Recarregar encerra as tags que já estavam em execução.
    window.location.reload();
    return;
  }
  listeners.forEach((listener) => listener());
}

export function CookiePreferences() {
  const saved = useSyncExternalStore(subscribe, readChoice, () => undefined);
  if (!saved) return null;
  return (
    <button className="cookie-preference" type="button"
      onClick={() => choose(saved === "granted" ? "denied" : "granted")}>
      {saved === "granted" ? "Revogar consentimento" : "Aceitar cookies"}
    </button>
  );
}

export function CookieConsent() {
  const saved = useSyncExternalStore(subscribe, readChoice, () => undefined);
  if (saved === "granted") {
    return (
      <>
        <Script id="gtm-init">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: 'granted', ad_storage: 'granted',
            ad_user_data: 'denied', ad_personalization: 'denied'
          });
          gtag('js', new Date());
          window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-PFWTN7R9" />
      </>
    );
  }
  if (saved !== null) return null;
  return (
    <aside className="cookie-notice" role="dialog" aria-label="Aviso de cookies" aria-live="polite">
      <p>
        Usamos cookies para medir visitas e o desempenho dos anúncios.{" "}
        <Link href="/privacidade">Saiba mais</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose("denied")}>Recusar</button>
        <button type="button" onClick={() => choose("granted")}>Aceitar</button>
      </div>
    </aside>
  );
}
