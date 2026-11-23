"use client";

import { techData } from "@/data/techData";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TechStack() {
  const { t } = useLanguage();

  const groups = [
    { title: t("tech.frontend"), items: techData.frontend, featured: true },
    { title: t("tech.languages"), items: techData.linguagens },
    { title: t("tech.tools"), items: techData.ferramentas },
    { title: t("tech.infra"), items: techData.infra },
  ];

  return (
    <section id="ferramentas" className="home-section">
      <div className="home-section__inner">
        <h2 className="home-heading home-heading--sm">{t("tech.title")}</h2>

        <div className="stack__grid">
          {groups.map((group) => (
            <div
              key={group.title}
              className={`stack__group${group.featured ? " stack__group--featured" : ""}`}
            >
              <h3>{group.title}</h3>
              <ul className="stack__list">
                {group.items.map(({ name, icon: Icon }) => (
                  <li key={name} className="stack__item">
                    <Icon className="stack__icon" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
