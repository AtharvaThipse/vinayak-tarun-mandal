import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="hero"
      style={{ backgroundImage: 'url("/assets/hero-banner.jpg")' }}
      aria-labelledby="hero-title"
    >
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-kicker">{t.hero.kicker}</span>
        <h1 id="hero-title">{t.hero.title}</h1>
        <p>{t.hero.description}</p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">{t.hero.about}</Link>
          <Link to="/events" className="btn btn-light">{t.hero.events}</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
