"use client";

import Link from "next/link";
import PhotoStrip from "@/components/ui/PhotoStrip";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  experienceTranslations,
  projectTranslations,
} from "@/data/translations";

interface ExperienceImage {
  src: string;
  alt: string;
}

interface Experience {
  company: string;
  period: string;
  position: string;
  type: string;
  description: string;
  images?: ExperienceImage[];
  projectSlugs?: string[];
}

export default function Experience() {
  const { t, language } = useLanguage();
  const experiences = experienceTranslations[
    language
  ] as unknown as Experience[];
  const projects = projectTranslations[language];

  return (
    <section className="home-section">
      <div className="home-section__inner">
        <h1 className="home-heading">{t("experience.title")}</h1>

        <ol className="jobs">
          {experiences.map((exp) => {
            const isCurrent = /atual|present/i.test(exp.period);
            const linked = (exp.projectSlugs ?? []).flatMap((slug) => {
              const project = projects.find((p) => p.slug === slug);
              return project ? [{ slug, title: project.title }] : [];
            });

            return (
              <li
                key={`${exp.company}-${exp.period}`}
                className={`job${isCurrent ? " job--current" : ""}`}
              >
                <div className="job__when">
                  <p className="job__period">{exp.period}</p>
                  <p className="job__type">{exp.type}</p>
                </div>

                <div className="job__what">
                  <h2 className="job__company">{exp.company}</h2>
                  <p className="job__position">{exp.position}</p>
                  <p className="job__desc">{exp.description}</p>

                  {linked.length > 0 && (
                    <div className="job__projects">
                      <h3>{t("experience.projects")}</h3>
                      <ul>
                        {linked.map((project) => (
                          <li key={project.slug}>
                            <Link href={`/projects/${project.slug}`}>
                              {project.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.images && exp.images.length > 0 && (
                    <PhotoStrip
                      variant="job"
                      label={exp.company}
                      photos={exp.images.map((image) => ({
                        src: image.src,
                        caption: image.alt,
                      }))}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
