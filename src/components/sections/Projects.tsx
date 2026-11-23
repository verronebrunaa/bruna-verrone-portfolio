"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { projectTranslations } from "@/data/translations";

const FEATURED_SLUGS = [
  "sandgen-figure",
  "livenergy-website",
  "odd-novo-website",
];

export default function Projects() {
  const { language, t } = useLanguage();
  const projects = projectTranslations[language];

  const featured = FEATURED_SLUGS.flatMap((slug) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [project] : [];
  });

  return (
    <section id="projetos" className="home-section">
      <div className="home-section__inner">
        <h2 className="home-heading">{t("home.projects.title")}</h2>

        <div className="works">
          {featured.map((project) => {
            const cover = "images" in project ? project.images[0] : undefined;
            const tags = "tags" in project ? project.tags.join(", ") : "";
            const href = `/projects/${project.slug}`;

            return (
              <article key={project.slug} className="work">
                <Link
                  href={href}
                  className="work__media"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <div className="work__frame">
                    {cover && (
                      <Image
                        src={cover}
                        alt=""
                        fill
                        sizes="(max-width: 900px) 90vw, 58vw"
                      />
                    )}
                  </div>
                </Link>

                <div className="work__text">
                  <h3 className="work__title">
                    <Link href={href}>{project.title}</Link>
                  </h3>
                  <p className="work__desc">{project.description}</p>
                  {tags && <p className="work__tags">{tags}</p>}
                  <Link href={href} className="work__link">
                    {t("home.projects.view")}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <Link href="/projects" className="works-all">
          {language === "pt"
            ? `Ver todos os ${projects.length} projetos`
            : `See all ${projects.length} projects`}
        </Link>
      </div>
    </section>
  );
}
