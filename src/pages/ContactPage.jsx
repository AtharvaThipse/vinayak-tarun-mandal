import { useLanguage } from "../context/LanguageContext";
import Contact from "../components/Contact";

function ContactPage() {
  const { t } = useLanguage();
  const [title, description] = t.pages.contact;

  return (
    <>
      <section className="page-banner"
      style={{
          backgroundImage: `url("/assets/contacts-banner.jpg")`,
        }}>
        <div className="container page-title">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <Contact />
    </>
  );
}

export default ContactPage;
