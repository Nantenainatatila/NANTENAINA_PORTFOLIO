import "./About.css";
import Reveal from "./Reveal";

const facts = [
  { label: "Formation", value: "Licence en informatique (Université Saint Vincent de Paul AKAMASOA)" },
  { label: "Localisation", value: "Antananarivo, Madagascar" },
  { label: "Langues", value: "Français, Malgache, Anglais" },
  { label: "Disponibilité", value: "Stage, alternance ou freelance" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about__layout">
        <div className="about__text">
          <h2 className="section__title">À propos</h2>
          <p>
            Développeur Full-Stack JavaScript, 
            diplômé d'une licence en 2026, je conçois des applications avec React, 
            Node.js et PostgreSQL. Pendant mon stage au MTEFOP, 
            j'ai découvert les besoins concrets d'une administration.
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
