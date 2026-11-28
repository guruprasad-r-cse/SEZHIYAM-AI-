"use client";

import { useEffect, useState, type ReactNode } from "react";
import { translations, type Language } from "@/lib/translations";
import IslCommunicationAssistant from "@/components/isl-communication-assistant";

type IconName =
  | "government"
  | "healthcare"
  | "education"
  | "charity";

function Icon({ name }: { name: IconName }) {
  const iconPaths: Record<IconName, ReactNode> = {
    government: (
      <>
        <path d="m3 9 9-5 9 5" />
        <path d="M4 10h16M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18" />
      </>
    ),
    healthcare: (
      <>
        <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
        <path d="M8 12h2l1.2-2.5L13 15l1.2-3H16" />
      </>
    ),
    education: (
      <>
        <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H20v17H5.5A2.5 2.5 0 0 1 3 17.5z" />
        <path d="M3 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h7m-7 3h7" />
      </>
    ),
    charity: (
      <>
        <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
        <path d="M12 9v6m-3-3h6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="category-icon"
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

function ArrowIcon() {
  return (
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
  );
}

const categoryIcons: IconName[] = [
  "government",
  "healthcare",
  "education",
  "charity",
];

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === "ta" ? "ta" : "en";
    document.title = translations[language].pageTitle;
  }, [language]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>

      <header className="site-header" id="top">
        <div className="header-inner">
          <a aria-label={copy.brandHomeLabel} className="brand" href="#top">
            <span aria-hidden="true" className="brand-mark">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-name">
              SEZHIYAM<span>AI</span>
            </span>
          </a>

          <nav aria-label={copy.mainNavigationLabel} className="main-nav">
            <a className="nav-link active" href="#top">
              {copy.nav.home}
            </a>
            <a className="nav-link" href="#about">
              {copy.nav.about}
            </a>
            <a className="nav-link" href="#services">
              {copy.nav.services}
            </a>
            <a className="nav-link" href="#accessibility">
              {copy.nav.accessibility}
            </a>
            <a className="nav-link" href="#sign-language">
              {copy.nav.signLanguage}
            </a>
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
            <a className="button button-small button-yellow" href="#services">
              {copy.nav.getStarted}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section aria-labelledby="hero-title" className="hero-section" id="about">
          <div aria-hidden="true" className="hero-glow hero-glow-one" />
          <div aria-hidden="true" className="hero-glow hero-glow-two" />
          <div className="hero-inner page-container">
            <div className="hero-copy">
              <p className="eyebrow">
                <span aria-hidden="true" className="eyebrow-dot" />
                {copy.hero.eyebrow}
              </p>
              <h1 id="hero-title">{copy.hero.title}</h1>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-yellow" href="#services">
                  {copy.hero.explore}
                  <ArrowIcon />
                </a>
                <a className="text-link" href="#how-it-works">
                  {copy.hero.discover}
                  <ArrowIcon />
                </a>
              </div>
              <div className="hero-assurance">
                <span aria-hidden="true" className="assurance-stars">
                  ✳
                </span>
                <span>{copy.hero.visualNote}</span>
              </div>
            </div>

            <div
              aria-label={`${copy.hero.visualTitle} ${copy.hero.visualDescription}`}
              className="hero-art"
              role="img"
            >
              <div aria-hidden="true" className="art-orbit orbit-outer" />
              <div aria-hidden="true" className="art-orbit orbit-inner" />
              <div aria-hidden="true" className="art-core">
                <span className="core-sparkle">✳</span>
                <span className="core-ring" />
                <span className="core-caption">S</span>
              </div>
              <span aria-hidden="true" className="orbit-node node-one" />
              <span aria-hidden="true" className="orbit-node node-two" />
              <span aria-hidden="true" className="orbit-node node-three" />
              <div className="art-label art-label-top">
                <span aria-hidden="true" className="mini-status" />
                {copy.hero.visualLabel}
              </div>
              <div className="art-card">
                <div className="art-card-heading">
                  <span>{copy.hero.visualTitle}</span>
                  <span aria-hidden="true" className="card-sparkle">
                    ✳
                  </span>
                </div>
                <p>{copy.hero.visualDescription}</p>
                <ul className="art-category-list">
                  {copy.hero.visualCategories.map((category, index) => (
                    <li key={category}>
                      <span aria-hidden="true" className={`category-dot dot-${index + 1}`} />
                      {category}
                    </li>
                  ))}
                </ul>
              </div>
              <span aria-hidden="true" className="art-decoration decoration-one">
                ✳
              </span>
              <span aria-hidden="true" className="art-decoration decoration-two">
                +
              </span>
            </div>
          </div>
          <a aria-label={copy.nav.services} className="hero-scroll" href="#services">
            <span aria-hidden="true" />
          </a>
        </section>

        <section aria-labelledby="services-title" className="section services-section" id="services">
          <div className="page-container">
            <div className="section-heading">
              <p className="eyebrow">{copy.categories.eyebrow}</p>
              <h2 id="services-title">{copy.categories.title}</h2>
              <p className="section-description">{copy.categories.description}</p>
            </div>
            <div className="category-grid">
              {copy.categories.items.map((item, index) => (
                <article className={`category-card category-card-${index + 1}`} key={item.title}>
                  <div className="category-card-top">
                    <span className="icon-frame">
                      <Icon name={categoryIcons[index]} />
                    </span>
                    <span aria-hidden="true" className="card-number">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    aria-label={`${copy.categories.exploreLabel}: ${item.title}`}
                    className="card-link"
                    href="#how-it-works"
                  >
                    {copy.categories.exploreLabel}
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="how-title"
          className="section how-section"
          id="how-it-works"
        >
          <div className="page-container how-layout">
            <div className="section-heading how-heading">
              <p className="eyebrow">{copy.how.eyebrow}</p>
              <h2 id="how-title">{copy.how.title}</h2>
              <p className="section-description">{copy.how.description}</p>
            </div>
            <ol className="steps-list">
              {copy.how.steps.map((step, index) => (
                <li className="step-item" key={step.title}>
                  <span aria-hidden="true" className="step-index">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="intelligence-title"
          className="section intelligence-section"
          id="intelligence"
        >
          <div className="page-container intelligence-layout">
            <div className="intelligence-intro">
              <p className="eyebrow">{copy.intelligence.eyebrow}</p>
              <h2 id="intelligence-title">{copy.intelligence.title}</h2>
              <p className="section-description">{copy.intelligence.description}</p>
              <div className="intelligence-mark" aria-hidden="true">
                <span className="intelligence-mark-core">S</span>
                <span className="intelligence-orbit intelligence-orbit-one" />
                <span className="intelligence-orbit intelligence-orbit-two" />
              </div>
              <p className="prototype-note">{copy.intelligence.note}</p>
            </div>
            <div className="intelligence-grid">
              {copy.intelligence.items.map((item, index) => (
                <article className="intelligence-card" key={item.title}>
                  <span aria-hidden="true" className="intelligence-card-index">
                    0{index + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="accessibility-title"
          className="section accessibility-section"
          id="accessibility"
        >
          <div className="page-container accessibility-layout">
            <div className="section-heading accessibility-heading">
              <p className="eyebrow">{copy.accessibility.eyebrow}</p>
              <h2 id="accessibility-title">{copy.accessibility.title}</h2>
              <p className="section-description">{copy.accessibility.description}</p>
              <p className="accessibility-note">{copy.accessibility.note}</p>
            </div>
            <div className="accessibility-list">
              {copy.accessibility.items.map((item) => {
                const statusClass =
                  item.status === "available"
                    ? "is-available"
                    : item.status === "partial"
                      ? "is-partial"
                      : "is-planned";
                return (
                  <article
                    className={`accessibility-item ${statusClass}`}
                    key={item.title}
                  >
                    <span aria-hidden="true" className="accessibility-symbol">
                      {item.status === "available"
                        ? "✓"
                        : item.status === "partial"
                          ? "◌"
                          : "○"}
                    </span>
                    <div className="accessibility-copy">
                      <div className="accessibility-item-heading">
                        <h3>{item.title}</h3>
                        <span className="status-label">
                          {item.status === "available"
                            ? copy.accessibility.availableLabel
                            : item.status === "partial"
                              ? copy.accessibility.partialLabel
                              : copy.accessibility.plannedLabel}
                        </span>
                      </div>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <IslCommunicationAssistant
          copy={copy.signLanguage}
          language={language}
        />

        <section aria-labelledby="trust-title" className="section trust-section" id="trust">
          <div className="page-container">
            <div className="trust-heading">
              <div className="section-heading">
                <p className="eyebrow">{copy.trust.eyebrow}</p>
                <h2 id="trust-title">{copy.trust.title}</h2>
                <p className="section-description">{copy.trust.description}</p>
              </div>
              <span aria-hidden="true" className="trust-seal">
                <span>✳</span>
              </span>
            </div>
            <div className="trust-grid">
              {copy.trust.items.map((item, index) => (
                <article className="trust-item" key={item.title}>
                  <span aria-hidden="true" className="trust-check">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="prototype-note trust-note">{copy.trust.note}</p>
          </div>
        </section>

        <section
          aria-labelledby="feedback-title"
          className="feedback-section"
          id="get-started"
        >
          <div aria-hidden="true" className="feedback-decoration feedback-decoration-one" />
          <div aria-hidden="true" className="feedback-decoration feedback-decoration-two" />
          <div className="page-container feedback-inner">
            <div>
              <p className="eyebrow">{copy.feedback.eyebrow}</p>
              <h2 id="feedback-title">{copy.feedback.title}</h2>
              <p>{copy.feedback.description}</p>
            </div>
            <a className="button button-dark" href="#accessibility">
              {copy.feedback.action}
              <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="page-container">
          <div className="footer-main">
            <div className="footer-about">
              <a aria-label={copy.brandHomeLabel} className="brand" href="#top">
                <span aria-hidden="true" className="brand-mark">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="brand-name">
                  SEZHIYAM<span>AI</span>
                </span>
              </a>
              <h2>{copy.footer.aboutTitle}</h2>
              <p>{copy.footer.aboutDescription}</p>
            </div>
            <div className="footer-links">
              <h2>{copy.footer.servicesTitle}</h2>
              <a href="#services">{copy.nav.services}</a>
              <a href="#how-it-works">{copy.how.title}</a>
              <a href="#intelligence">{copy.intelligence.eyebrow}</a>
            </div>
            <div className="footer-links">
              <h2>{copy.footer.accessibilityTitle}</h2>
              <a href="#accessibility">{copy.nav.accessibility}</a>
              <a href="#get-started">{copy.footer.contact}</a>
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
    </>
  );
}
