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

// Construit l'arborescence : l'indentation décide du niveau de chaque puce ou numéro
function decouper(text) {
  const blocs = [];
  let pile = []; // listes ouvertes, de la plus externe à la plus profonde
  let code = null;
  let ligneVide = false;

  for (const ligne of text.split("\n")) {
    if (ligne.trim().startsWith("```")) {
      if (code) code = null;
      else blocs.push((code = { type: "code", lignes: [] }));
      pile = [];
      continue;
    }
    if (code) {
      code.lignes.push(ligne);
      continue;
    }
    if (!ligne.trim()) {
      ligneVide = true;
      continue;
    }

    const element = ligne.match(/^(\s*)(?:([-*+•◦])|(\d+)[.)])\s+(.*)/);
    if (element) {
      const [, espaces, puce, numero, contenu] = element;
      const type = puce ? "ul" : "ol";
      let retrait = espaces.replace(/\t/g, "    ").length;

      // Puces non indentées collées sous un numéro : ce sont ses sous-points
      let sommet = pile[pile.length - 1];
      if (type === "ul" && sommet?.type === "ol" && retrait === sommet.retrait && !ligneVide) {
        retrait = sommet.retrait + 1;
      }

      // On referme les niveaux plus profonds que la ligne actuelle
      while (pile.length && pile[pile.length - 1].retrait > retrait) pile.pop();
      sommet = pile[pile.length - 1];
      if (sommet && sommet.retrait === retrait && sommet.type !== type) {
        pile.pop();
        sommet = pile[pile.length - 1];
      }

      if (!sommet || sommet.retrait < retrait) {
        const liste = { type, retrait, debut: numero ? Number(numero) : undefined, items: [] };
        if (sommet) sommet.items[sommet.items.length - 1].enfants.push(liste);
        else blocs.push(liste);
        pile.push(liste);
      }
      pile[pile.length - 1].items.push({ texte: contenu, enfants: [] });
    } else if (pile.length && /^\s{2,}/.test(ligne)) {
      // Texte indenté : suite de l'élément en cours
      const items = pile[pile.length - 1].items;
      items[items.length - 1].enfants.push({ type: "p", texte: ligne.trim() });
    } else {
      pile = [];
      const titre = ligne.match(/^\s*#{1,6}\s+(.*)/);
      blocs.push({ type: titre ? "titre" : "p", texte: titre ? titre[1] : ligne });
    }
    ligneVide = false;
  }
  return blocs;
}

function rendre(bloc, key) {
  if (bloc.type === "code") return <pre key={key}><code>{bloc.lignes.join("\n")}</code></pre>;
  if (bloc.type === "titre") return <p key={key}><strong>{inline(bloc.texte)}</strong></p>;
  if (bloc.type === "p") return <p key={key}>{inline(bloc.texte)}</p>;
  const Liste = bloc.type;
  return (
    <Liste key={key} start={bloc.debut}>
      {bloc.items.map((item, i) => (
        <li key={i}>
          {inline(item.texte)}
          {item.enfants.map(rendre)}
        </li>
      ))}
    </Liste>
  );
}

export default function FormattedText({ text }) {
  return decouper(text).map(rendre);
}
