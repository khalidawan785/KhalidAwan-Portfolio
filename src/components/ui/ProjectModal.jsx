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
      className="m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0f0f0f] text-white backdrop:bg-black/80"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-primary mb-1">{project.category}</p>
            <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-medium">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className="p-2 rounded-lg border border-white/15 hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div tabIndex={0} aria-label={`${project.title} screenshots`} className="max-h-[320px] lg:max-h-[60vh] overflow-y-auto rounded-xl border border-white/10">
            <img src={project.image} alt={`${project.title} screenshots`} className="block w-full h-auto" />
          </div>
          <div>
            <p className="text-white/70 leading-relaxed mb-6">{project.description}</p>
            {project.features && (
              <ul className="space-y-3 mb-6">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-white/80 leading-relaxed">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 text-xs text-primary bg-primary/10 border border-primary/20 rounded-md">{tech}</span>
              ))}
            </div>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90">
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
