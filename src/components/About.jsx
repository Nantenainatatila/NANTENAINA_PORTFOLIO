import "./About.css";
import Reveal from "./Reveal";

const facts = [
  { label: "Formation", value: "Licence en Développement web (Université Saint Vincent de Paul AKAMASOA)" },
  { label: "Diplômes", value: "Licence (2026), DTS en informatique (2025), Bac série D (2023)" },
  { label: "Stages au MTEFOP", value: "Portail web (avril à octobre 2026), supervision réseau PRTG (mars à juin 2025)" },
  { label: "Localisation", value: "Antananarivo, Madagascar" },
  { label: "Langues", value: "Français, Malgache, Anglais" },
  { label: "Disponibilité", value: "Freelance, remote, hybride ou sur site" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about__layout">
        <Reveal>
          <div className="about__text">
            <h2 className="section__title">À propos</h2>
            <p>
              Développeur Full-Stack JavaScript, diplômé d'une licence en 2026, je
              conçois des applications avec React, Node.js et PostgreSQL. J'ai fait
              deux stages au MTEFOP : la mise en place d'une supervision réseau avec
              PRTG en 2025, puis la création d'un portail web en 2026.
            </p>
            <p>
              Ce qui me motive : transformer une idée en quelque chose que les
              gens peuvent vraiment utiliser. J'aime apprendre de nouveaux outils
              et travailler en équipe.
            </p>
            <p>
              En dehors du code, j'aime le sport et la musique.
            </p>
          </div>
        </Reveal>

        <dl className="about__facts">
          {facts.map((f) => (
            <Reveal key={f.label}>
              <div key={f.label} className="about__fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}