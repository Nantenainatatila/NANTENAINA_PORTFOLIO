import Reveal from "./Reveal";
import "./Projects.css";
import { projects } from "../data/projects";
import { useState } from "react";
import TechTag from "./TechTag";
import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  const [galerie, setGalerie] = useState(null); // projet dont la galerie est ouverte

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal><h2 className="section__title">Projets</h2></Reveal>
        <Reveal>
          <p className="section__subtitle">
          Ce que j'ai réalisé.
        </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((p, i) => {
            return (
              <Reveal key={p.title} delay={(i % 2) * 150}>
              <article className="project">
              <h3 className="project__title">{p.title}</h3>
              
              <button
                type="button"
                className="project__photo-btn"
                onClick={() => setGalerie(p)}
                aria-label={`Voir les captures du projet ${p.title}`}
              >
                <img
                  className="project__photo"
                  src={p.image}
                  alt=""
                />
                {p.images?.length > 0 && (
                  <span className="project__photo-count">{p.images.length} captures</span>
                )}
              </button>
              <p className="project__desc">{p.description}</p>
              <ul className="project__tech">
                {p.tech.map((t) => (
                  <li key={t}>
                    <TechTag name={t} />
                  </li>
                ))}
              </ul>
              
              <div className="project__links">
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer">
                    Code source
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                   Démonstration
                  </a>
                )}
              </div>
              
            </article>
              </Reveal>
            );
          })}
        </div>
      </div>
      {galerie && (
        <ProjectGallery
          title={galerie.title}
          images={galerie.images}
          onClose={() => setGalerie(null)}
        />
      )}
    </section>
  );
}