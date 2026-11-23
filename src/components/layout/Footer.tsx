"use client";

import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useLanguage } from "@/contexts/LanguageContext";

const contacts = [
  { label: "E-mail", href: "mailto:verronebruna@gmail.com", icon: MdEmail },
  { label: "WhatsApp", href: "https://wa.me/+5511941779929", icon: FaWhatsapp },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/verronebruna/", icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/verronebrunaa", icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/verronebru/", icon: FaInstagram },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__cta">
          <a href="mailto:verronebruna@gmail.com">{t("footer.cta")}</a>
        </p>
        <p className="site-footer__note">{t("hero.description2")}</p>

        <ul className="site-footer__links">
          {contacts.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon className="site-footer__icon" aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="site-footer__legal">
          {t("footer.developedWith")} Bruna Verrone. © {new Date().getFullYear()}{" "}
          {t("footer.rights")}.
        </p>
      </div>
    </footer>
  );
}
