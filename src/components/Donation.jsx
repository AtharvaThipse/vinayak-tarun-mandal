import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function Donation() {
  const { t } = useLanguage();
  const [showImage, setShowImage] = useState(false);

  const handleDonationClick = () => {
    setShowImage(true);
  };

  return (
    <section className="section donation-section">
      <div className="container donation-grid">
        <div className="donation-copy">
          <span className="eyebrow donation-eyebrow">
            {t.donation.eyebrow}
          </span>

          <h2>{t.donation.title}</h2>

          <p>{t.donation.text}</p>
        </div>

        <div className="donation-actions">
          <button
            type="button"
            className="btn btn-light"
            onClick={handleDonationClick}
          >
            {t.donation.button}
          </button>

          {showImage && (
            <div className="donation-image">
              <img
                src="/assets/donation.jpeg"
                alt="Donation"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Donation;