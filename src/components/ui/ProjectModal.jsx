import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check, ExternalLink, X } from "lucide-react";

// Native <dialog>: focus trapping and Escape come from the browser
const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-page text-ink backdrop:bg-black/70"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-medium text-accent-text mb-1">{project.category}</p>
            <h3 id="project-modal-title" className="wide text-2xl sm:text-3xl">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className="icon-btn shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div tabIndex={0} aria-label={`${project.title} screenshots`} className="max-h-[320px] lg:max-h-[60vh] overflow-y-auto rounded-xl border border-line">
            <img src={project.image} alt={`${project.title} screenshots`} className="block w-full h-auto" />
          </div>
          <div>
            <p className="text-soft leading-relaxed mb-6">{project.description}</p>
            {project.features && (
              <ul className="space-y-3 mb-6">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-ink leading-relaxed">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent-text" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 text-sm bg-panel rounded-md">{tech}</span>
              ))}
            </div>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Visit website <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>,
    document.body
  );
};

export default ProjectModal;
