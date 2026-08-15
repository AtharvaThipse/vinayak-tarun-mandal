import { useLanguage } from "../context/LanguageContext";

function Committee() {
  const { t } = useLanguage();

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.committee.eyebrow}</span>
          <h2>{t.committee.title}</h2>
          <p>{t.committee.intro}</p>
        </div>

        <div className="committee-grid">
          {t.committee.items.map((member, index) => (
            <article className="committee-card" key={member.role}>
              <div className="committee-image">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
              </div>

              <div className="committee-content">
                <span className="committee-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{member.name}</h3>

                <span className="committee-role">
                  {member.role}
                </span>

                <p>{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Committee;


// import { useLanguage } from "../context/LanguageContext";

// function Committee() {
//   const { t } = useLanguage();
//   return (
//     <section className="section section-alt">
//       <div className="container">
//         <div className="section-heading">
//           <span className="eyebrow">{t.committee.eyebrow}</span>
//           <h2>{t.committee.title}</h2>
//           <p>{t.committee.intro}</p>
//         </div>
//         <div className="card-grid">
//           {t.committee.items.map(([role, description], index) => (
//             <article className="feature-card" key={role}>
//               <div className="feature-icon">0{index + 1}</div>
//               <h3>{role}</h3><p>{description}</p>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// export default Committee;
