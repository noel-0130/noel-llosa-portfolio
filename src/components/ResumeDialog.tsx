import { useEffect, useRef } from 'react';
import { profile, resume } from '../data/content';

type ResumeDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function ResumeDialog({ open, onClose }: ResumeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="resume"
      aria-labelledby="cvtitle"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) onClose();
      }}
    >
      <div className="toolbar">
        <button className="btn blue" id="print" type="button" onClick={() => window.print()}>
          Print / Save PDF
        </button>
        <button className="close" aria-label="Close résumé" type="button" onClick={onClose}>
          ×
        </button>
      </div>
      <article className="cv">
        <h2 id="cvtitle">{profile.name}</h2>
        <p className="headline">{resume.headline}</p>
        <address>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </address>

        <h3>Profile</h3>
        <p>{resume.profile}</p>

        <h3>Experience</h3>
        {resume.experience.map((item) => (
          <div key={item.title}>
            <h4>{item.title}</h4>
            <div className="dates">{item.dates}</div>
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}

        <h3>Selected skills</h3>
        <p>{resume.skills}</p>

        <h3>Personal projects</h3>
        <p>
          {resume.projects.map((project, index) => (
            <span key={project.name}>
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                <strong>{project.name}</strong>
              </a>{' '}
              — {project.note}
              {index < resume.projects.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>

        <h3>Education</h3>
        <p>{resume.education}</p>
      </article>
    </dialog>
  );
}
