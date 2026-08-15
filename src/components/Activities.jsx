import { useLanguage } from "../context/LanguageContext";

function Activities() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.activities.eyebrow}</span>
          <h2>{t.activities.title}</h2>
          <p>{t.activities.intro}</p>
        </div>
        <div className="card-grid">
          {t.activities.items.map(([icon, title, text]) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon">{icon}</div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Activities;
