"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

const items = [
  {
    key: "sumup",
    image: "/assets/pictures/news/women-tech-generation-brazil-sumup.avif",
    href: "https://www.sumup.com/careers/women-tech-generation-brazil/",
  },
  {
    key: "lighting",
    image: "/assets/pictures/news/Facens-grupoIluminação.jpg",
    href: "https://joins.emnuvens.com.br/joins/article/view/846/548",
  },
  {
    key: "brick",
    image: "/assets/pictures/news/Facens-GrupoTijolo.jpg",
    href: "https://joins.emnuvens.com.br/joins/article/view/290/239",
  },
];

export default function News() {
  const { t } = useLanguage();

  return (
    <section className="home-section">
      <div className="home-section__inner">
        <h1 className="home-heading">{t("news.title")}</h1>

        <div className="works">
          {items.map((item) => (
            <article key={item.key} className="work">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="work__media"
                aria-hidden="true"
                tabIndex={-1}
              >
                <div className="work__frame">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 90vw, 58vw"
                  />
                </div>
              </a>

              <div className="work__text">
                <h2 className="work__title">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {t(`news.${item.key}.title`)}
                  </a>
                </h2>
                <p className="work__desc">{t(`news.${item.key}.description`)}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work__link"
                >
                  {t(`news.${item.key}.link`)}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
