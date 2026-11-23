"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "@/components/ui/LanguageSelector";

const links = [
  { href: "/projects", key: "nav.projects" },
  { href: "/experience", key: "nav.experience" },
  { href: "/courses", key: "nav.courses" },
  { href: "/news", key: "nav.news" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link href="/" className="site-mark">
          Bruna Verrone
        </Link>

        <button
          className="site-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <RxCross1 size={24} /> : <RxHamburgerMenu size={24} />}
        </button>

        <nav className={`site-nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="site-nav__link"
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
          <LanguageSelector />
        </nav>
      </div>
    </header>
  );
}
