import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/content';
import { GitHubIcon } from './Icons';
import { TechLogo } from './TechLogo';

const imageModules = {
  techhub: import.meta.glob('../images/TechHub/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
  devflow: import.meta.glob('../images/DevFlow/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
} as const;

function imagesFor(key: keyof typeof imageModules): string[] {
  return Object.entries(imageModules[key])
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, value]) => value as string);
}

const projectImages: Record<keyof typeof imageModules, string[]> = {
  techhub: imagesFor('techhub'),
  devflow: imagesFor('devflow'),
};

function PreviewDialog({
  images,
  index,
  name,
  alt,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  index: number;
  name: string;
  alt: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const total = images.length;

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
        <span className="image-preview-title">{alt}</span>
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

        <img src={images[index]} alt={alt} className="image-preview-img" />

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

function ProjectVisual({ name, images, alt }: { name: string; images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const [preview, setPreview] = useState(false);
  const total = images.length;
  const go = (next: number) => setIndex((next + total) % total);
  const currentAlt = `${alt} (${index + 1} of ${total})`;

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
          {images[index] ? <img className="project-preview" src={images[index]} alt={currentAlt} loading="lazy" /> : null}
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
          {images.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              className={`visual-dot${dotIndex === index ? ' active' : ''}`}
              aria-label={`Show ${name} screenshot ${dotIndex + 1}`}
              aria-pressed={dotIndex === index}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
      )}

      {preview && images[index] && (
        <PreviewDialog
          images={images}
          index={index}
          name={name}
          alt={currentAlt}
          onClose={() => setPreview(false)}
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
        />
      )}
    </figure>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="wrapper" aria-labelledby="projectshead">
      <div className="section-head">
        <h2 id="projectshead">Personal projects</h2>
      </div>
      {projects.map((project, index) => (
        <article className={`project${index % 2 === 1 ? ' alt' : ''}`} key={project.name}>
          <ProjectVisual name={project.name} images={projectImages[project.image]} alt={project.imageAlt} />
          <div>
            <h3>{project.name}</h3>
            <div className="tools">
              {project.tech.map((tech) => (
                <TechLogo key={`${project.name}-${tech.id}`} tech={tech} />
              ))}
            </div>
            <p>{project.description}</p>
            <div className="project-actions">
              {project.actions.map((action) => (
                <a
                  key={action.label}
                  className={action.kind === 'secondary' ? 'code' : 'btn blue'}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {action.kind === 'github' ? <GitHubIcon /> : null}
                  {action.label}
                </a>
              ))}
            </div>
            {project.note ? <p className="note">{project.note}</p> : null}
          </div>
        </article>
      ))}
    </section>
  );
}
