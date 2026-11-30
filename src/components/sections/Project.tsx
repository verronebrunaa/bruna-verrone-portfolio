"use client";

import Image from "next/image";
import Link from "next/link";
import { FaBolt, FaFlagCheckered, FaUserAstronaut } from "react-icons/fa";
import LoopVideo from "@/components/ui/LoopVideo";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProjects } from "@/lib/projects";

export default function ProjectClient({
  slug,
}: {
  readonly slug: string;
}) {
  const { t, language } = useLanguage();

  const projects = getProjects(language);
  const index = projects.findIndex((p) => p.slug === slug);
  const translated = projects[index];
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];

  if (!translated) {
    return null;
  }

  const { caseStudy, liveLink, gitHubLink } = translated;
  const images = translated.images ?? [];
  const tags = translated.tags?.join(", ");
  const extraLinks = translated.extraLinks ?? [];

  const categoryLabel = t(`projects.filter.${translated.category}`);

  return (
    <main>
      <article className="home-section">
        <div className="home-section__inner">
          <Link href="/projects" className="back-link">
            {t("projects.back")}
          </Link>

          <h1 className="project-detail__title">{translated.title}</h1>
          <p className="project-detail__category">{categoryLabel}</p>
          {tags && <p className="project-detail__tags">{tags}</p>}

          {images[0] && (
            <div className={`cover cover--${translated.category}`}>
              <div className="cover__frame">
                <Image
                  src={images[0]}
                  alt={translated.title}
                  fill
                  sizes="(max-width: 1320px) 94vw, 1250px"
                  priority
                />
              </div>
            </div>
          )}

          <div className="project-detail__grid">
            <div className="project-detail__text">
              <p className="project-detail__lead">{translated.description}</p>

              {caseStudy && (
                <div className="case">
                  <section className="case__block">
                    <h2 className="case__heading">
                      <FaUserAstronaut aria-hidden="true" />
                      {t("project.role")}
                    </h2>
                    <p>{caseStudy.role}</p>
                  </section>

                  {caseStudy.highlights.length > 0 && (
                    <section className="case__block">
                      <h2 className="case__heading">
                        <FaBolt aria-hidden="true" />
                        {t("project.highlights")}
                      </h2>
                      <ul className="case__list">
                        {caseStudy.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {caseStudy.outcome && (
                    <section className="case__block">
                      <h2 className="case__heading">
                        <FaFlagCheckered aria-hidden="true" />
                        {t("project.outcome")}
                      </h2>
                      <p className="case__outcome">{caseStudy.outcome}</p>
                    </section>
                  )}
                </div>
              )}
            </div>

            <div className="project-detail__links">
              {liveLink && (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--solid"
                >
                  {t("projects.live")}
                </a>
              )}
              {gitHubLink && (
                <a
                  href={gitHubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  {t("projects.github")}
                </a>
              )}
              {extraLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {(images.length > 1 || translated.video) && (
            <div className="shots">
              {translated.video && <LoopVideo {...translated.video} />}
              {images.slice(1).map((src) => (
                <div key={src} className="shots__item">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 1320px) 94vw, 1250px"
                  />
                </div>
              ))}
            </div>
          )}

          {next.slug !== translated.slug && (
            <nav className="project-nav" aria-label={t("projects.title")}>
              <Link
                href={`/projects/${previous.slug}`}
                className="project-nav__link"
              >
                <span>{t("projects.previous")}</span>
                {previous.title}
              </Link>
              <Link
                href={`/projects/${next.slug}`}
                className="project-nav__link project-nav__link--next"
              >
                <span>{t("projects.next")}</span>
                {next.title}
              </Link>
            </nav>
          )}
        </div>
      </article>
    </main>
  );
}
