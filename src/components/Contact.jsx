import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();
  const form = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    emailjs
      .sendForm(
        "service_ptuk57d",
        "template_2je4u0c",
        form.current,
        {
          publicKey: "Uvyke5lxrpx6I_Mjt",
        }
      )
      .then(
        () => {
          setSubmitted(true);
          form.current.reset();
        },
        (error) => {
          console.error("Email sending failed:", error);
          alert("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>

          <div className="contact-details">
            <div className="contact-detail">
              <strong>📍 {t.contact.address}</strong>
              <span>{t.contact.addressText}</span>
            </div>

            <div className="contact-detail">
              <strong>✉️ {t.contact.email}</strong>
              <span>vinayaktarunmandal@gmail.com</span>
            </div>

            <div className="contact-detail">
              <strong>📞 {t.contact.phone}</strong>
              <span>+91 7038722676</span>
            </div>
          </div>
        </div>

        <div className="contact-card">
          <h3>{t.contact.formTitle}</h3>

          <form
            ref={form}
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">{t.contact.name}</label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder={t.contact.namePlaceholder}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">{t.contact.email}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder={t.contact.messagePlaceholder}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {t.contact.submit}
            </button>

            {submitted && (
              <p className="form-success" role="status">
                {t.contact.success}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
// import { useState } from "react";
// import { useLanguage } from "../context/LanguageContext";

// function Contact() {
//   const [submitted, setSubmitted] = useState(false);
//   const { t } = useLanguage();

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     setSubmitted(true);
//     event.currentTarget.reset();
//   };

//   return (
//     <section className="section" id="contact">
//       <div className="container contact-grid">
//         <div className="contact-copy">
//           <span className="eyebrow">{t.contact.eyebrow}</span>
//           <h2>{t.contact.title}</h2>
//           <p>{t.contact.text}</p>
//           <div className="contact-details">
//             <div className="contact-detail"><strong>📍 {t.contact.address}</strong><span>{t.contact.addressText}</span></div>
//             <div className="contact-detail"><strong>✉️ {t.contact.email}</strong><span>vinayaktarunmandal@gmail.com</span></div>
//             <div className="contact-detail"><strong>📞 {t.contact.phone}</strong><span>+91 7038722676</span></div>
//           </div>
//         </div>
//         <div className="contact-card">
//           <h3>{t.contact.formTitle}</h3>
//           <form className="contact-form" onSubmit={handleSubmit}>
//             <div className="form-row">
//               <div className="form-group">
//                 <label htmlFor="name">{t.contact.name}</label>
//                 <input id="name" name="name" required placeholder={t.contact.namePlaceholder} />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="email">{t.contact.email}</label>
//                 <input id="email" name="email" type="email" required placeholder={t.contact.emailPlaceholder} />
//               </div>
//             </div>
//             <div className="form-group">
//               <label htmlFor="message">{t.contact.message}</label>
//               <textarea id="message" name="message" required placeholder={t.contact.messagePlaceholder} />
//             </div>
//             <button type="submit" className="btn btn-primary">{t.contact.submit}</button>
//             {submitted && <p className="form-success" role="status">{t.contact.success}</p>}
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }
// export default Contact;
