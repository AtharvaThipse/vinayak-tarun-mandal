import { useLanguage } from "../context/LanguageContext";
import Events from "../components/Events";

function EventsPage() {
  const { t } = useLanguage();
  const [title, description] = t.pages.events;

  return (
    <>
      <section
        className="page-banner"
        style={{
          backgroundImage: `url("/assets/events-banner.jpg")`,
        }}
      >
        <div className="container page-title">
          <span className="eyebrow">{t.events.eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <Events />
    </>
  );
}

export default EventsPage;