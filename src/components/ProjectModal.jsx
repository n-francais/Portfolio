import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Chips } from "./Sheet";

// Fenêtre de détails d'un projet. Rendue directement dans <body> : la feuille de verre des onglets
// (transform, backdrop-filter) enfermerait sinon une fenêtre en `position: fixed`.
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const { details } = project;

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation(); // Échap ferme la fenêtre, sans changer d'onglet
      onClose();
    };
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("hashchange", onClose); // bouton « retour » du navigateur
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("hashchange", onClose);
      opener?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button type="button" className="modal-close" ref={closeRef} onClick={onClose} aria-label="Fermer">✕</button>
        <p className="meta">
          <b>{project.org}</b>
          {project.meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </p>
        <h2 id="project-modal-title">{project.title}</h2>
        <p className="modal-lead">{project.context}</p>
        <div className="modal-actions">
          {details.live && (
            <a className="btn primary" href={details.live} target="_blank" rel="noopener noreferrer">Jouer en ligne</a>
          )}
          {details.repo && (
            <a className="btn" href={details.repo} target="_blank" rel="noopener noreferrer">Voir le code sur GitHub</a>
          )}
        </div>
        {details.sections.map((section) => (
          <section key={section.title}>
            <h3>{section.title}</h3>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <Chips items={project.tags} />
      </div>
    </div>,
    document.body,
  );
}
