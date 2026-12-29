import { useEffect, useRef, useState } from "react";

const DUREE = 3000; // temps d'affichage de chaque capture, en millisecondes

// Image de couverture d'un projet : les captures défilent tant que la carte est visible
export default function ProjectCover({ images, debut }) {
  const [index, setIndex] = useState(() => Math.max(0, images.findIndex((i) => i.src === debut)));
  const ref = useRef(null);

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting && images.length > 1) {
        timer = setInterval(() => setIndex((i) => (i + 1) % images.length), DUREE);
      }
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [images.length]);

  // La capture suivante est chargée à l'avance pour éviter un blanc
  useEffect(() => {
    new Image().src = images[(index + 1) % images.length].src;
  }, [images, index]);

  return (
    <span ref={ref} className="project__cover">
      <img key={index} className="project__photo" src={images[index].src} alt="" />
    </span>
  );
}
