"use client";

import { useEffect, useRef, useState } from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(SplitText);

const EMAIL = "verronebruna@gmail.com";

const contacts = [
  { label: "E-mail", href: `mailto:${EMAIL}`, icon: MdEmail },
  { label: "WhatsApp", href: "https://wa.me/+5511941779929", icon: FaWhatsapp },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/verronebruna/", icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/verronebrunaa", icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/verronebru/", icon: FaInstagram },
];

export default function Footer() {
  const { t, language } = useLanguage();
  const ctaRef = useRef<HTMLParagraphElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    cta.style.minHeight = `${cta.offsetHeight}px`;
    const split = new SplitText(cta, {
      type: "words,chars",
      wordsClass: "site-footer__word",
      charsClass: "site-footer__char",
    });
    gsap.set(split.chars, { "--w": 50 });

    let tween: gsap.core.Tween | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        tween = gsap.to(split.chars, {
          "--w": 125,
          duration: 1.2,
          ease: "elastic.out(1, 0.6)",
          stagger: 0.04,
          onComplete: () => {
            cta.style.minHeight = "";
          },
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(cta);

    return () => {
      observer.disconnect();
      tween?.kill();
      split.revert();
      cta.style.minHeight = "";
    };
  }, [language]);

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__cta" ref={ctaRef}>
          {t("footer.cta")}
        </p>
        <p className="site-footer__note">{t("hero.description2")}</p>

        <ul className="site-footer__links">
          {contacts.map(({ label, href, icon: Icon }) => {
            const isEmail = href.startsWith("mailto:");

            return (
              <li key={label}>
                <a
                  href={href}
                  onClick={isEmail ? copyEmail : undefined}
                  {...(isEmail
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <Icon className="site-footer__icon" aria-hidden="true" />
                  {isEmail ? (
                    <span className="site-footer__swap" aria-live="polite">
                      <span className="site-footer__text" data-active={!copied}>
                        {label}
                      </span>
                      <span className="site-footer__text" data-active={copied}>
                        {t("footer.copied")}
                      </span>
                    </span>
                  ) : (
                    <span className="site-footer__text">{label}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="site-footer__legal">
          {t("footer.developedWith")} Bruna Verrone. © {new Date().getFullYear()}{" "}
          {t("footer.rights")}.
        </p>
      </div>
    </footer>
  );
}
