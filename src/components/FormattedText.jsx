// Mise en forme des réponses de l'assistant : listes, numéros, gras, code et liens.
// Aucune dépendance, et aucun HTML injecté : tout passe par des éléments React.

const INLINE =
  /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|(https?:\/\/[^\s<>()*`]*[^\s<>()*`.,;:!?'"»])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|\*\*(.+?)\*\*|`([^`]+)`/g;

function lien(href, texte, key) {
  return (
    <a key={key} href={href} target="_blank" rel="noreferrer">
      {texte}
    </a>
  );
}

function inline(text) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const [tout, label, url, urlSeule, email, gras, code] = m;
    const key = m.index;
    parts.push(text.slice(last, m.index));
    if (url) parts.push(lien(url, label, key));
    else if (urlSeule) parts.push(lien(urlSeule, urlSeule, key));
    else if (email) parts.push(lien(`mailto:${email}`, email, key));
    else if (gras) parts.push(<strong key={key}>{inline(gras)}</strong>);
    else parts.push(<code key={key}>{code}</code>);
    last = m.index + tout.length;
  }
  parts.push(text.slice(last));
  return parts;
}

function decouper(text) {
  const blocs = [];
  let code = null;
  for (const ligne of text.split("\n")) {
    if (ligne.trim().startsWith("```")) {
      if (code) code = null;
      else blocs.push((code = { type: "code", lignes: [] }));
      continue;
    }
    if (code) {
      code.lignes.push(ligne);
      continue;
    }
    if (!ligne.trim()) continue;

    const puce = ligne.match(/^\s*[-*•]\s+(.*)/);
    const numero = ligne.match(/^\s*(\d+)[.)]\s+(.*)/);
    const titre = ligne.match(/^\s*#{1,6}\s+(.*)/);
    const type = puce ? "ul" : numero ? "ol" : titre ? "titre" : "p";
    const contenu = puce ? puce[1] : numero ? numero[2] : titre ? titre[1] : ligne;
    const dernier = blocs[blocs.length - 1];

    if ((type === "ul" || type === "ol") && dernier?.type === type) dernier.lignes.push(contenu);
    else blocs.push({ type, lignes: [contenu], debut: numero ? Number(numero[1]) : undefined });
  }
  return blocs;
}

export default function FormattedText({ text }) {
  return decouper(text).map((bloc, i) => {
    if (bloc.type === "code") return <pre key={i}><code>{bloc.lignes.join("\n")}</code></pre>;
    if (bloc.type === "titre") return <p key={i}><strong>{inline(bloc.lignes[0])}</strong></p>;
    if (bloc.type === "p") return <p key={i}>{inline(bloc.lignes[0])}</p>;
    const Liste = bloc.type;
    return (
      <Liste key={i} start={bloc.debut}>
        {bloc.lignes.map((l, j) => <li key={j}>{inline(l)}</li>)}
      </Liste>
    );
  });
}
