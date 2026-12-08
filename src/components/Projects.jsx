import { useCallback, useState } from "react";
import Sheet, { Chips } from "./Sheet";
import ProjectModal from "./ProjectModal";
import projects from "../data/projects";

// Les projets à la une d'abord.
const ordered = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

export default function Projects() {
  const [opened, setOpened] = useState(null);
  const close = useCallback(() => setOpened(null), []);

  return (
    <Sheet title="Projets" lead="Alternance chez Legrand, SAÉ du BUT et projets de cours et personnels.">
      <div className="grid">
        {ordered.map((p) => (
          <article key={p.title} className={`card${p.featured ? " featured" : ""}${p.details ? " clickable" : ""}`}>
            <p className="meta">
              <b>{p.org}</b>
              {(p.meta || []).map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
            <h3>{p.title}</h3>
            {p.context && <p className="ctx">{p.context}</p>}
            {p.bullets?.length > 0 && (
              <ul className="bul">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {p.tags?.length > 0 && <Chips items={p.tags} />}
            {p.details && (
              // Le bouton couvre toute la carte (voir `.card-open::after`) tout en restant accessible au clavier.
              <button type="button" className="card-open" onClick={() => setOpened(p)} aria-haspopup="dialog">
                Voir le projet <span aria-hidden="true">→</span>
              </button>
            )}
          </article>
        ))}
      </div>
      {opened && <ProjectModal project={opened} onClose={close} />}
    </Sheet>
  );
}
