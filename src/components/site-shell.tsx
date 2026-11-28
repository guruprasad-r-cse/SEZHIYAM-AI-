"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { translations, type Language } from "@/lib/translations";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within SiteShell");
  }
  return context;
}

const navigationItems = [
  { href: "/", getLabel: (language: Language) => translations[language].nav.home },
  {
    href: "/government-schemes",
    getLabel: (language: Language) => translations[language].categories.items[0].title,
  },
  {
    href: "/healthcare",
    getLabel: (language: Language) => translations[language].categories.items[1].title,
  },
  {
    href: "/education-scholarships",
    getLabel: (language: Language) => translations[language].categories.items[2].title,
  },
  {
    href: "/charitable-support",
    getLabel: (language: Language) => translations[language].categories.items[3].title,
  },
  {
    href: "/isl-communication",
    getLabel: (language: Language) => translations[language].nav.signLanguage,
  },
  { href: "/about", getLabel: (language: Language) => translations[language].nav.about },
  {
    href: "/accessibility",
    getLabel: (language: Language) => translations[language].nav.accessibility,
  },
];

function Brand({ label }: { label: string }) {
  return (
    <Link aria-label={label} className="brand" href="/">
      <span aria-hidden="true" className="brand-mark">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">
        SEZHIYAM<span>AI</span>
      </span>
    </Link>
  );
}

function SiteHeader({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const copy = translations[language];
  const pathname = usePathname();

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <header className="site-header" id="top">
        <div className="header-inner">
          <Brand label={copy.brandHomeLabel} />
          <nav aria-label={copy.mainNavigationLabel} className="main-nav">
            {navigationItems.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={pathname === item.href ? "nav-link active" : "nav-link"}
                href={item.href}
                key={item.href}
              >
                {item.getLabel(language)}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div
              aria-label={copy.languageSelectorLabel}
              className="language-switch"
              role="group"
            >
              <button
                aria-label={copy.switchToEnglish}
                aria-pressed={language === "en"}
                className={language === "en" ? "language-option selected" : "language-option"}
                onClick={() => setLanguage("en")}
                type="button"
              >
                EN
              </button>
              <span aria-hidden="true" className="language-divider" />
              <button
                aria-label={copy.switchToTamil}
                aria-pressed={language === "ta"}
                className={language === "ta" ? "language-option selected" : "language-option"}
                onClick={() => setLanguage("ta")}
                type="button"
              >
                தமிழ்
              </button>
            </div>
            <Link
              className="button button-small button-yellow"
              href="/government-schemes"
            >
              {copy.nav.getStarted}
              <svg
                aria-hidden="true"
                className="arrow-icon"
                fill="none"
                focusable="false"
                viewBox="0 0 20 20"
              >
                <path
                  d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

function SiteFooter({ language }: { language: Language }) {
  const copy = translations[language];

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-about">
            <Brand label={copy.brandHomeLabel} />
            <h2>{copy.footer.aboutTitle}</h2>
            <p>{copy.footer.aboutDescription}</p>
          </div>
          <div className="footer-links">
            <h2>{copy.footer.servicesTitle}</h2>
            {navigationItems.slice(1, 6).map((item) => (
              <Link href={item.href} key={item.href}>
                {item.getLabel(language)}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <h2>{copy.footer.accessibilityTitle}</h2>
            <Link href="/about">{copy.footer.aboutTitle}</Link>
            <Link href="/accessibility">{copy.nav.accessibility}</Link>
            <Link href="/#get-started">{copy.footer.contact}</Link>
            <a href="#privacy">{copy.footer.privacy}</a>
          </div>
        </div>
        <p className="privacy-note" id="privacy">
          {copy.footer.privacyNote}
        </p>
        <div className="footer-bottom">
          <p>{copy.footer.copyright}</p>
          <a href="#top">
            {copy.footer.backToTop}
            <span aria-hidden="true"> ↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const languageContext = useMemo(
    () => ({ language, setLanguage }),
    [language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={languageContext}>
      <SiteHeader language={language} setLanguage={setLanguage} />
      {children}
      <SiteFooter language={language} />
    </LanguageContext.Provider>
  );
}
