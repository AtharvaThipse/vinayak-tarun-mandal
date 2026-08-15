import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    "/assets/gallery-1.jpeg",
    "/assets/gallery-2.jpeg",
    "/assets/gallery-3.jpeg",
    "/assets/gallery-4.jpeg",
    "/assets/gallery-5.jpeg",
    "/assets/gallery-6.jpeg",
  ];

  useEffect(() => {
    if (!selectedImage) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <section className="section section-alt" id="gallery">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.gallery.eyebrow}</span>
          <h2>{t.gallery.title}</h2>
          <p>{t.gallery.intro}</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <button
              type="button"
              className="gallery-item"
              key={image}
              onClick={() => setSelectedImage(image)}
              aria-label={`View ${t.gallery.items[index]} full size`}
            >
              <img src={image} alt={t.gallery.items[index]} />
              <span>{t.gallery.items[index]}</span>
            </button>
          ))}
        </div>

        <div className="center-action">
          <Link to="/gallery" className="btn btn-outline">
            {t.gallery.all}
          </Link>
        </div>
      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full size gallery image"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage} alt="Full size gallery" />
            <a
              className="btn btn-light gallery-download"
              href={selectedImage}
              download
            >
              Download Image
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
