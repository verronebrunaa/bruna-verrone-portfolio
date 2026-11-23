"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { aboutTranslations } from "@/data/translations";

export default function About() {
  const { t, language } = useLanguage();
  const about = aboutTranslations[language];
  const paragraphs: string[] = [about.description]
    .flat()
    .map((paragraph) => paragraph.trim());
  const lastIndex = paragraphs.length - 1;

  return (
    <section id="sobre" className="home-section about-home">
      <div className="home-section__inner">
        <h2 className="home-heading">{t("about.title")}</h2>

        <div className="about-home__body">
          {paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === 0 ? "about-home__lead" : undefined}
            >
              {paragraph}
              {index === lastIndex && (
                <>
                  {" "}
                  <a
                    href={about.freelanceLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {about.freelanceLink.text}
                  </a>
                  .
                </>
              )}
            </p>
          ))}
        </div>
      </div>

      <div
        className="strip"
        role="region"
        aria-label={language === "pt" ? "Fotos" : "Photos"}
        tabIndex={0}
      >
        {about.images.map((image) => (
          <figure key={image.src} className="strip__item">
            <Image
              src={image.src}
              alt=""
              width={0}
              height={0}
              sizes="(max-width: 700px) 80vw, 480px"
            />
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
