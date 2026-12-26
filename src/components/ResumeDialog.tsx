import { useEffect, useRef } from 'react';
import { profile, resume } from '../data/content';

type ResumeDialogProps = {
  open: boolean;
  onClose: () => void;
};

const RESUME_PDF = '/resume/Noel_Llosa_Software_Engineer_CV.pdf';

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
      className="resume-dialog"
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
      <div className="toolbar resume-toolbar">
        <div className="resume-toolbar-copy">
          <p className="resume-toolbar-title" id="cvtitle">Resume preview</p>
          <p className="resume-toolbar-sub">{profile.name} — {resume.headline}</p>
        </div>
        <div className="resume-toolbar-actions">
          <button className="close" aria-label="Close resume preview" type="button" onClick={onClose}>
            ×
          </button>
        </div>
      </div>

      <div className="resume-preview">
        <div className="resume-preview-frame">
          <iframe
            className="resume-pdf"
            src={`${RESUME_PDF}#toolbar=0&navpanes=0&view=FitH`}
            title={`${profile.name} resume PDF preview`}
          />
          <div className="resume-hover-download">
            <a className="btn blue" href={RESUME_PDF} download="Noel_Llosa_Software_Engineer_CV.pdf" aria-label="Download resume PDF">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M12 3v12" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 19h14" />
              </svg>
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="resume-mobile-fallback">
          <article className="cv">
            <h2>{profile.name}</h2>
            <p className="headline">{resume.headline}</p>
            <address>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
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
                  <a href={project.href} target="_blank" rel="noopener noreferrer"><strong>{project.name}</strong></a> — {project.note}
                  {index < resume.projects.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
            <h3>Education</h3>
            <p>{resume.education}</p>
          </article>
        </div>
      </div>
    </dialog>
  );
}
