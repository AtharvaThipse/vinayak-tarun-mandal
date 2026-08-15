import { useLanguage } from "../context/LanguageContext";

function Mission() {
  const { t } = useLanguage();
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.mission.eyebrow}</span>
          <h2>{t.mission.title}</h2>
          <p>{t.mission.intro}</p>
        </div>
        <div className="card-grid">
          {t.mission.items.map(([title, text], index) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon">0{index + 1}</div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Mission;
