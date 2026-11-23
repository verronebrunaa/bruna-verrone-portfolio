"use client";

import { coursesData } from "@/data/translations";
import { useLanguage } from "@/contexts/LanguageContext";

function endMonth(period: string): number {
  const end = period.split("-").pop()?.trim() ?? "";
  const [first, second] = end.split("/");
  return second
    ? Number(second) * 12 + Number(first)
    : Number(first) * 12 + 12;
}

export default function Course() {
  const { t, language } = useLanguage();
  const courses = [...coursesData[language]].sort(
    (a, b) => endMonth(b.period) - endMonth(a.period)
  );

  return (
    <section className="home-section">
      <div className="home-section__inner">
        <h1 className="home-heading">{t("courses.title")}</h1>

        <ul className="rows">
          {courses.map((course) => (
            <li key={`${course.name}-${course.period}`} className="row">
              <p className="row__when">{course.period}</p>

              <div className="row__main">
                <h2 className="row__title">{course.name}</h2>
                <p className="row__meta">{course.school}</p>
              </div>

              <div className="row__links">
                {course.link.map((link) => (
                  <a
                    key={link.src}
                    href={link.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row__link"
                  >
                    {t("courses.certificate")}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
