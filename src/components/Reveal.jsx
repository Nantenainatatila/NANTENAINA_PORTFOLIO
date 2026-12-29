import { useEffect, useRef, useState } from "react";
import "./Reveal.css";

// Enveloppe un contenu : il apparaît en fondu quand il entre dans l'écran
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Anciens navigateurs : on affiche directement
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    // Apparaît quand le haut de l'élément dépasse de 80px le bas de l'écran
    const entree = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0, rootMargin: "0px 0px -80px 0px" }
    );
    // Se cache seulement une fois complètement sorti de l'écran (évite le clignotement)
    const sortie = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setVisible(false);
    });

    entree.observe(el);
    sortie.observe(el);
    return () => {
      entree.disconnect();
      sortie.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}