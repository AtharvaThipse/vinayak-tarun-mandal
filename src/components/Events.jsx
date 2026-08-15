import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Events() {
  const { t } = useLanguage();
  return (
    <section className="section" id="events">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.events.eyebrow}</span>
          <h2>{t.events.title}</h2>
          <p>{t.events.intro}</p>
        </div>
        <div className="events-list">
          {t.events.items.map(([day, month, title, description, type]) => (
            <article className="event-card" key={`${day}-${month}`}>
              <div className="event-date"><strong>{day}</strong><span>{month}</span></div>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className="event-tag">{t.events.types[type]}</span>
            </article>
          ))}
        </div>
        <div className="center-action">
          <Link to="/events" className="btn btn-outline">{t.events.all}</Link>
        </div>
      </div>
    </section>
  );
}
export default Events;
