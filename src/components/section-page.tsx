"use client";

import { useEffect } from "react";
import Link from "next/link";
import IslCommunicationAssistant from "@/components/isl-communication-assistant";
import { useLanguage } from "@/components/site-shell";
import {
  servicePageCopy,
  type ServicePageKey,
} from "@/lib/route-page-copy";
import {
  governmentSources,
  type GovernmentSourceCategory,
} from "@/lib/government-sources";
import { translations } from "@/lib/translations";

type PageKey = ServicePageKey | "isl" | "about" | "accessibility";

const resourceCategories: Partial<
  Record<PageKey, GovernmentSourceCategory[]>
> = {
  government: ["Central Government", "Tamil Nadu Government"],
  healthcare: ["Healthcare"],
  education: ["Education and Scholarships"],
};

export default function SectionPage({ page }: { page: PageKey }) {
  const { language } = useLanguage();
  const copy = translations[language];
  const isServicePage = page in servicePageCopy[language];
  const serviceCopy = isServicePage
    ? servicePageCopy[language][page as ServicePageKey]
    : null;
  const title =
    serviceCopy?.title ??
    (page === "about"
      ? copy.footer.aboutTitle
      : page === "accessibility"
        ? copy.accessibility.title
        : copy.signLanguage.title);

  useEffect(() => {
    document.title = `${title} | SEZHIYAM AI`;
  }, [title]);

  if (page === "isl") {
    return (
      <main id="main-content">
        <IslCommunicationAssistant
          copy={copy.signLanguage}
          language={language}
        />
      </main>
    );
  }

  if (page === "accessibility") {
    return (
      <main id="main-content">
        <section
          aria-labelledby="accessibility-title"
          className="section accessibility-section"
        >
          <div className="page-container accessibility-layout">
            <div className="section-heading accessibility-heading">
              <p className="eyebrow">{copy.accessibility.eyebrow}</p>
              <h1 id="accessibility-title">{copy.accessibility.title}</h1>
              <p className="section-description">
                {copy.accessibility.description}
              </p>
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
                        <h2>{item.title}</h2>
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
      </main>
    );
  }

  if (page === "about") {
    return (
      <main id="main-content">
        <section className="section route-page-section">
          <div className="page-container">
            <div className="section-heading route-page-heading">
              <p className="eyebrow">{copy.intelligence.eyebrow}</p>
              <h1>{copy.footer.aboutTitle}</h1>
              <p className="section-description">
                {copy.footer.aboutDescription}
              </p>
            </div>
            <div className="route-card-grid">
              {copy.intelligence.items.map((item, index) => (
                <article className="category-card" key={item.title}>
                  <span className="card-number">0{index + 1}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <p className="accessibility-note">
              {copy.intelligence.note}
            </p>
            <Link className="button button-yellow route-page-cta" href="/">
              {copy.nav.home}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (!serviceCopy) {
    return null;
  }

  const categories = resourceCategories[page] ?? [];
  const sources = governmentSources.filter((source) =>
    categories.includes(source.category),
  );

  return (
    <main id="main-content">
      <section className="section route-page-section">
        <div className="page-container">
          <div className="section-heading route-page-heading">
            <p className="eyebrow">{serviceCopy.eyebrow}</p>
            <h1>{serviceCopy.title}</h1>
            <p className="section-description">{serviceCopy.description}</p>
          </div>

          <div className="section-heading route-subheading">
            <h2>{serviceCopy.stepsTitle}</h2>
          </div>
          <div className="route-card-grid">
            {serviceCopy.steps.map((step, index) => (
              <article className="category-card" key={step.title}>
                <span className="card-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <section aria-labelledby="route-resources-title" className="route-resources">
            <div className="section-heading">
              <h2 id="route-resources-title">{serviceCopy.resourcesTitle}</h2>
            </div>
            {sources.length > 0 ? (
              <ul className="route-resource-list">
                {sources.map((source) => (
                  <li className="route-resource" key={source.id}>
                    <div>
                      <h3>{source.name}</h3>
                      <p>{source.coverage}</p>
                    </div>
                    <span
                      className={
                        source.verificationStatus === "verified"
                          ? "route-resource-status is-verified"
                          : "route-resource-status"
                      }
                    >
                      {source.verificationStatus === "verified"
                        ? serviceCopy.sourceVerified
                        : serviceCopy.sourcePending}
                    </span>
                    <a
                      aria-label={`${serviceCopy.sourceLink}: ${source.name}`}
                      className="text-link"
                      href={source.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {serviceCopy.sourceLink}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="accessibility-note">{serviceCopy.sourceNote}</p>
          </section>

          <p className="prototype-note route-page-note">{serviceCopy.note}</p>
          <Link className="button button-yellow route-page-cta" href="/">
            {copy.nav.home}
          </Link>
        </div>
      </section>
    </main>
  );
}
