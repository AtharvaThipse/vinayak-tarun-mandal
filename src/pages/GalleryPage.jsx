import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function GalleryPage() {
  const { t } = useLanguage();
  const [title, description] = t.pages.gallery;
  const [selectedImage, setSelectedImage] = useState(null);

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

  const galleryItems = [
    // Images
    {
      type: "image",
      src: "/assets/gallery-1.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-2.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-3.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-4.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-5.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-6.jpeg",
    },

    // Additional images
    {
      type: "image",
      src: "/assets/gallery-7.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-8.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-9.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-10.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-11.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-12.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-13.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-14.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-15.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-16.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-17.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-18.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-19.jpg",
    },
    {
      type: "image",
      src: "/assets/gallery-20.jpg",
    },
     {
      type: "image",
      src: "/assets/gallery-21.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-22.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-23.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-24.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-25.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-26.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-27.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-28.jpeg",
    },
    {
      type: "image",
      src: "/assets/gallery-29.jpeg",
    },


    // Videos
    {
      type: "video",
      src: "/assets/video-1.mp4",
    },
    {
      type: "video",
      src: "/assets/video-2.mp4",
    },
    {
      type: "video",
      src: "/assets/video-3.mp4",
    },
    {
      type: "video",
      src: "/assets/video-4.mp4",
    },
    {
      type: "video",
      src: "/assets/video-5.mp4",
    },
    {
      type: "video",
      src: "/assets/video-6.mp4",
    },
    {
      type: "video",
      src: "/assets/video-7.mp4",
    },
    {
      type: "video",
      src: "/assets/video-8.mp4",
    },
    {
      type: "video",
      src: "/assets/video-9.mp4",
    },
    {
      type: "video",
      src: "/assets/video-10.mp4",
    },
    {
      type: "video",
      src: "/assets/video-11.mp4",
    },
    {
      type: "video",
      src: "/assets/video-12.mp4",
    },

  ];

  return (
    <>
      {/* Gallery Banner */}
      <section
        className="page-banner"
        style={{
          backgroundImage: `url("/assets/gallery-banner.jpeg")`,
        }}
      >
        <div className="container page-title">
          <span className="eyebrow">{t.gallery.eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      {/* Full Gallery */}
      <section className="section section-alt full-gallery">
        <div className="container">

          <div className="full-gallery-grid">
            {galleryItems.map((item, index) => (
              <div className="full-gallery-item" key={item.src}>

                {item.type === "image" ? (
                  <button
                    type="button"
                    className="full-gallery-image-button"
                    onClick={() => setSelectedImage(item.src)}
                    aria-label={`View Gallery ${index + 1} full size`}
                  >
                    <img
                      src={item.src}
                      alt={`Gallery ${index + 1}`}
                    />
                  </button>
                ) : (
                  <video
                    src={item.src}
                    controls
                    preload="metadata"
                  />
                )}

              </div>
            ))}
          </div>

        </div>
      </section>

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
    </>
  );
}

export default GalleryPage;

// import Gallery from "../components/Gallery";

// function GalleryPage() {
//   const { t } = useLanguage();
//   const [title, description] = t.pages.gallery;

//   return (
//     <>
//       <section
//         className="page-banner"
//         style={{
//           backgroundImage: `url("/assets/gallery-banner.jpeg")`,
//           height: "900px",
//           minHeight: "0",
//           backgroundSize: "100% 100%",
//           backgroundPosition: "center center",
//           backgroundRepeat: "no-repeat",
//         }}
//       >
//         <div className="container page-title">
//           <span className="eyebrow">{t.gallery.eyebrow}</span>

//           <h1>{title}</h1>

//           <p>{description}</p>
//         </div>
//       </section>

//       <Gallery />
//     </>
//   );
// }

// export default GalleryPage;
