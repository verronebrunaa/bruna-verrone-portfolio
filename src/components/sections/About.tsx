"use client";

import PhotoStrip from "@/components/ui/PhotoStrip";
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

        <PhotoStrip
          variant="about"
          autoplay
          label={language === "pt" ? "Fotos" : "Photos"}
          photos={about.images.map((image) => ({
            src: image.src,
            caption: image.alt,
          }))}
        />
      </div>
    </section>
  );
}
