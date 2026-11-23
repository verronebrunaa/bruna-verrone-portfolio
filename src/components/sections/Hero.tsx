"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useLanguage } from "@/contexts/LanguageContext";
import HeroParticles from "./HeroParticles";

gsap.registerPlugin(SplitText);

export default function Hero() {
  const { t, language } = useLanguage();
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const name = nameRef.current;
    if (!name) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      gsap.set(name, { opacity: 1 });
      return;
    }

    const split = new SplitText(name.querySelectorAll(".home-hero__line"), {
      type: "chars",
      charsClass: "home-hero__char",
    });

    gsap.set(name, { opacity: 1 });
    const tween = gsap.fromTo(
      split.chars,
      { "--w": 50, opacity: 0 },
      {
        "--w": 112,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.6)",
        stagger: 0.05,
      }
    );

    return () => {
      tween.kill();
      split.revert();
    };
  }, []);

  return (
    <section className="home-hero">
      <HeroParticles />

      <div className="home-hero__inner">
        <h1 className="home-hero__name" ref={nameRef} aria-label="Bruna Verrone">
          <span className="home-hero__line">Bruna</span>
          <span className="home-hero__line">Verrone</span>
        </h1>

        <figure className="home-hero__photo">
          <Image
            src="/assets/pictures/BrunaVerrone.jpg"
            alt={
              language === "pt"
                ? "Bruna Verrone sorrindo, sentada com o notebook no colo"
                : "Bruna Verrone smiling, sitting with a laptop on her lap"
            }
            width={760}
            height={1140}
            sizes="(max-width: 900px) 70vw, 30vw"
            priority
          />
        </figure>

        <div className="home-hero__intro">
          <p className="home-hero__lead">{t("hero.lead")}</p>
          <div className="home-hero__actions">
            <a href="#projetos" className="btn btn--solid">
              {t("hero.cta.projects")}
            </a>
            <a
              href="https://wa.me/+5511941779929"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              {t("hero.whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
