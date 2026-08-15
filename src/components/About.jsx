import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function About() {
  const { t } = useLanguage();
  const values = [
    [t.about.unity, t.about.unityText],
    [t.about.service, t.about.serviceText],
    [t.about.culture, t.about.cultureText],
    [t.about.youth, t.about.youthText],
  ];

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2>{t.about.title}</h2>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <Link to="/about" className="btn btn-outline">{t.about.more}</Link>
        </div>
        <div className="info-card">
          <h3>{t.about.values}</h3>
          <ul className="info-list">
            {values.map(([title, text]) => (
              <li key={title}>
                <span className="info-icon">✓</span>
                <span><strong>{title}:</strong> {text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
export default About;
