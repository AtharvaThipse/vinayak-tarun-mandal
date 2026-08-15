import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>विनायक तरुण मंडळ</h3>
            <p>{t.footer.aboutText}</p>
          </div>
          <div>
            <h3>{t.footer.quick}</h3>
            <ul>
              <li><Link to="/">{t.nav.home}</Link></li>
              <li><Link to="/about">{t.nav.about}</Link></li>
              <li><Link to="/events">{t.nav.events}</Link></li>
              <li><Link to="/gallery">{t.nav.gallery}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{t.footer.contact}</h3>
            <ul>
              <li>{t.footer.state}</li>
              <li>+91 7038722676</li>
              <li>vinayaktarunmandal@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Vinayak Tarun Mandal. {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
export default Footer;
