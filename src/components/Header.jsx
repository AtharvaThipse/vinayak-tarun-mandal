import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const links = [
    { label: t.nav.home, path: "/" },
    { label: t.nav.about, path: "/about" },
    { label: t.nav.events, path: "/events" },
    { label: t.nav.gallery, path: "/gallery" },
    { label: t.nav.contact, path: "/contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">व</span>
          <span className="brand-text">
            <strong>विनायक तरुण मंडळ</strong>
            <span>{t.brandTag}</span>
          </span>
        </NavLink>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Night mode" : "Day mode"}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          </button>

          <button
            type="button"
            className="language-toggle"
            onClick={toggleLanguage}
            aria-label={`${t.language}: ${t.switchTo}`}
            title={`${t.language}: ${t.switchTo}`}
          >
            {language === "mr" ? "EN" : "मराठी"}
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "×" : "☰"}
          </button>
        </div>

        <nav aria-label="Main navigation">
          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
