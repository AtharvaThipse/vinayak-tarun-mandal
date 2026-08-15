
import { useLanguage } from "../context/LanguageContext";
import About from "../components/About";
import Mission from "../components/Mission";
import Activities from "../components/Activities";

function AboutPage() {
  const { t } = useLanguage();
  const [title, description] = t.pages.about;

  return (
    <>
      <section
        className="page-banner"
        style={{
          backgroundImage: `url("/assets/about-banner.jpg")`,
        }}
      >
        <div className="container page-title">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <About />
      <Mission />
      <Activities />
    </>
  );
}

export default AboutPage;