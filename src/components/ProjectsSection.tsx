import { useEffect, useId, useRef, useState } from 'react';
import { projects, type Project } from '../data/content';
import devFlowWorkspaces from '../images/DevFlow/1.png';
import devFlowProjects from '../images/DevFlow/2.png';
import devFlowIssueList from '../images/DevFlow/3.png';
import devFlowBoard from '../images/DevFlow/4.png';
import devFlowIssueDetail from '../images/DevFlow/5.png';
import techHubStorefront from '../images/TechHub/1.png';
import { GitHubIcon } from './Icons';
import { TechLogo } from './TechLogo';

type ProjectScreenshot = { src: string; alt: string };

const projectImages: Record<Project['image'], ProjectScreenshot[]> = {
  techhub: [{ src: techHubStorefront, alt: 'TechHub storefront' }],
  devflow: [
    { src: devFlowBoard, alt: 'DevFlow task board with issues grouped by status' },
    { src: devFlowWorkspaces, alt: 'DevFlow workspace list' },
    { src: devFlowProjects, alt: 'DevFlow workspace projects and issue progress' },
    { src: devFlowIssueList, alt: 'DevFlow issue list with search and filters' },
    { src: devFlowIssueDetail, alt: 'DevFlow issue editor with assignment, status, and notifications' },
  ],
};

function PreviewDialog({
  image,
  index,
  name,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  image: ProjectScreenshot;
  index: number;
  name: string;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (total < 2) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPrev, onNext, total]);

  return (
    <dialog
      ref={ref}
      className="image-preview-dialog"
      aria-label={`${name} image preview`}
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
      <div className="image-preview-bar">
        <span className="image-preview-title">{image.alt}</span>
        <button type="button" className="close" aria-label="Close preview" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="image-preview-body">
        {total > 1 && (
          <button type="button" className="preview-nav prev" aria-label={`Previous ${name} screenshot`} onClick={onPrev}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}

        <img src={image.src} alt={image.alt} className="image-preview-img" />

        {total > 1 && (
          <button type="button" className="preview-nav next" aria-label={`Next ${name} screenshot`} onClick={onNext}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        )}
      </div>
      {total > 1 && <div className="image-preview-count">{index + 1} / {total}</div>}
    </dialog>
  );
}

function ProjectVisual({ name, images }: { name: string; images: ProjectScreenshot[] }) {
  const [index, setIndex] = useState(0);
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const [preview, setPreview] = useState(false);
  const total = images.length;
  const go = (next: number) => setIndex((next + total) % total);
  const currentImage = images[index];

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    setHoverSide(x < rect.width / 2 ? 'left' : 'right');
  };

  return (
    <figure className="visual project-visual">
      <div className="visual-frame" onMouseMove={onMove} onMouseLeave={() => setHoverSide(null)}>
        <button
          type="button"
          className="preview-trigger"
          onClick={() => setPreview(true)}
          aria-label={`Open ${name} screenshot preview`}
        >
          <img className="project-preview" src={currentImage.src} alt={currentImage.alt} loading="lazy" />
          <span className="preview-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
            </svg>
            Preview
          </span>
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              className={`visual-nav prev${hoverSide === 'left' ? ' show' : ''}`}
              aria-label={`Previous ${name} screenshot`}
              onClick={() => go(index - 1)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className={`visual-nav next${hoverSide === 'right' ? ' show' : ''}`}
              aria-label={`Next ${name} screenshot`}
              onClick={() => go(index + 1)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="visual-dots" aria-label={`${name} screenshots`}>
          {images.map((image, dotIndex) => (
            <button
              key={image.src}
              type="button"
              className={`visual-dot${dotIndex === index ? ' active' : ''}`}
              aria-label={`Show ${name} screenshot ${dotIndex + 1}`}
              aria-pressed={dotIndex === index}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
      )}

      {preview && (
        <PreviewDialog
          image={currentImage}
          index={index}
          name={name}
          total={total}
          onClose={() => setPreview(false)}
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
        />
      )}
    </figure>
  );
}

function ProjectDemo({ name, src }: { name: string; src: string }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  function openDemo() {
    dialogRef.current?.showModal();
    void videoRef.current?.play().catch(() => {
      // Native controls let visitors start playback if the browser blocks it.
    });
  }

  return (
    <>
      <button type="button" className="btn blue" data-icon="play" aria-haspopup="dialog" onClick={openDemo}>
        Watch demo
      </button>
      <dialog ref={dialogRef} className="demo-dialog image-preview-dialog" aria-labelledby={titleId} onClose={() => videoRef.current?.pause()}>
        <div className="image-preview-bar">
          <strong className="image-preview-title" id={titleId}>{name} demo</strong>
          <button type="button" className="close" aria-label="Close demo" onClick={() => dialogRef.current?.close()}>
            ×
          </button>
        </div>
        <video ref={videoRef} src={src} aria-label={`${name} demo video`} controls playsInline preload="none" />
      </dialog>
    </>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="wrapper" aria-labelledby="projectshead">
      <div className="section-head">
        <h2 id="projectshead">Personal projects</h2>
      </div>
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div className="project-copy">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.ownership && <p className="ownership">{project.ownership}</p>}
            <div className="project-actions">
              {project.demoVideo && <ProjectDemo name={project.name} src={project.demoVideo} />}
              {project.actions.map((action) => (
                <a
                  key={action.label}
                  className={action.kind === 'primary' ? 'btn blue' : 'btn'}
                  data-icon={action.icon}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {action.icon === 'github' && <GitHubIcon />}
                  {action.label}
                </a>
              ))}
            </div>
            {project.note ? <p className="note">{project.note}</p> : null}
            <div className="tools" role="group" aria-label={`${project.name} tech stack`}>
              {project.tech.map((tech) => (
                <TechLogo key={`${project.name}-${tech.id}`} tech={tech} />
              ))}
            </div>
          </div>
          <ProjectVisual name={project.name} images={projectImages[project.image]} />
        </article>
      ))}
    </section>
  );
}
