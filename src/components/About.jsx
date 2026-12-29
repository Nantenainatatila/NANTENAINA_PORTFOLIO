import "./About.css";
import Reveal from "./Reveal";

const facts = [
  { label: "Formation", value: "Licence en Développement web (Université Saint Vincent de Paul AKAMASOA)" },
  { label: "Localisation", value: "Antananarivo, Madagascar" },
  { label: "Langues", value: "Français, Malgache, Anglais" },
  { label: "Disponibilité", value: "Freelance, remote, hybride ou sur site" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about__layout">
        <div className="about__text">
          <h2 className="section__title">À propos</h2>
          <p>
            Développeur Full-Stack JavaScript, diplômé d'une licence en 2026, je
            conçois des applications avec React, Node.js et PostgreSQL. Pendant
            mon stage au MTEFOP, j'ai découvert les besoins concrets d'une
            administration.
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