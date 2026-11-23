"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProjects } from "@/lib/projects";
import { ProjectCategory } from "@/types/project";

export default function ProjectsPage() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">(
    "all"
  );

  const projects = getProjects(language);
  const visible =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const filters: Array<{ key: ProjectCategory | "all"; label: string }> = [
    { key: "all", label: t("projects.filter.all") },
    { key: "professional", label: t("projects.filter.professional") },
    { key: "personal", label: t("projects.filter.personal") },
    { key: "academic", label: t("projects.filter.academic") },
  ];

  return (
    <>
      <Header />
      <main>
        <section className="home-section">
          <div className="home-section__inner">
            <h1 className="home-heading">{t("projects.title")}</h1>

            <div className="filters" role="group">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`filters__button filters__button--${filter.key}`}
                  aria-pressed={activeFilter === filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="catalog__empty">{t("projects.noProjects")}</p>
            ) : (
              <div className="catalog">
                {visible.map((project) => {
                  const cover = project.images?.[0];
                  const tags = project.tags?.join(", ");

                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className={`tile tile--${project.category}`}
                    >
                      <div className="tile__media">
                        <div className="tile__frame">
                          {cover ? (
                            <Image
                              src={cover}
                              alt=""
                              fill
                              sizes="(max-width: 560px) 90vw, (max-width: 900px) 45vw, 30vw"
                            />
                          ) : (
                            <span className="tile__letter" aria-hidden="true">
                              {project.title.charAt(0)}
                            </span>
                          )}
                        </div>
                      </div>
                      <h2 className="tile__title">{project.title}</h2>
                      {tags && <p className="tile__tags">{tags}</p>}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
