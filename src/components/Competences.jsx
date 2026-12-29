import "./Competences.css";
import Reveal from "./Reveal";
import TechTag from "./TechTag";

const groups = [
  { title: "Front-end", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Back-end", items: ["Node.js", "Express", "API REST"] },
  { title: "Outils", items: ["Git", "GitHub", "Vite", "Neon db", "Vercel","Docker"]},
  {title: "Database", items: ["PostgreSQL","MySQL","MongoDB"]},
  { title: "Réseaux", items: ["PRTG", "DHCP", "DNS", "MikroTik"] }
];

export default function Competences() {
  return (
    <section id="competences" className="section">
      <div className="container">
        <Reveal><h2 className="section__title">Compétences</h2></Reveal>
        <Reveal>
          <p className="section__subtitle">
          Les technologies que j'utilise au quotidien.
        </p>
        </Reveal>

        <div className="skills__grid">
          {groups.map((g) => (
            <Reveal key={g.title}>
              <div key={g.title} className="skills__card">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>
                    <TechTag name={item} />
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
            
          ))}
        </div>
      </div>
    </section>
  );
}