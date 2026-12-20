import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { TechItem } from '../data/techCatalog';

type TechLogoProps = {
  tech: TechItem;
};

function domainOf(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function TechLogo({ tech }: TechLogoProps) {
  const [open, setOpen] = useState(false);
  const [below, setBelow] = useState(false);
  const [position, setPosition] = useState({ left: 0, tip: 22 });
  const rootRef = useRef<HTMLSpanElement>(null);
  const popRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const frame = useRef<number | undefined>(undefined);
  const restoringFocus = useRef(false);
  const reduceMotion = useReducedMotion();
  const popId = useId();

  const clearCloseTimer = () => window.clearTimeout(closeTimer.current);

  const close = useCallback(() => {
    clearCloseTimer();
    if (frame.current !== undefined) window.cancelAnimationFrame(frame.current);
    frame.current = undefined;
    setOpen(false);
  }, []);

  const place = useCallback(() => {
    frame.current = undefined;
    const root = rootRef.current;
    const pop = popRef.current;
    if (!root || !pop || !root.getClientRects().length) return;

    const rect = root.getBoundingClientRect();
    const width = pop.offsetWidth;
    const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
    const spaceAbove = rect.top - headerBottom;
    const spaceBelow = window.innerHeight - rect.bottom;
    const shouldFlip = spaceAbove < pop.offsetHeight + 10 && spaceBelow > spaceAbove;
    setBelow(shouldFlip);

    const middle = rect.left + rect.width / 2;
    const edge = document.documentElement.clientWidth - 12 - width;
    const left = Math.max(12, Math.min(middle - width / 2, edge)) - rect.left;
    setPosition({ left, tip: middle - rect.left - left });
  }, []);

  const schedulePlace = useCallback(() => {
    if (frame.current === undefined) frame.current = window.requestAnimationFrame(place);
  }, [place]);

  const openPopover = useCallback(() => {
    clearCloseTimer();
    if (restoringFocus.current) return;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    schedulePlace();

    const handleOutside = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && !rootRef.current?.contains(target)) close();
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const restore = rootRef.current?.contains(document.activeElement);
      if (restore) {
        restoringFocus.current = true;
        triggerRef.current?.focus({ preventScroll: true });
        restoringFocus.current = false;
      }
      close();
    };
    const handleReflow = () => schedulePlace();

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('toggle', handleReflow, true);
    window.addEventListener('resize', handleReflow);
    window.addEventListener('scroll', handleReflow, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('toggle', handleReflow, true);
      window.removeEventListener('resize', handleReflow);
      window.removeEventListener('scroll', handleReflow);
    };
  }, [open, close, schedulePlace]);

  useEffect(() => () => {
    clearCloseTimer();
    if (frame.current !== undefined) window.cancelAnimationFrame(frame.current);
  }, []);

  const handlePointerEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== 'touch') openPopover();
  };

  const handlePointerLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === 'touch' || rootRef.current?.contains(document.activeElement)) return;
    clearCloseTimer();
    closeTimer.current = window.setTimeout(close, 130);
  };

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    openPopover();
    // Keyboard activation (detail === 0) moves focus to the link when present.
    if (event.detail === 0 && tech.url) {
      window.requestAnimationFrame(() => {
        popRef.current?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
      });
    }
  };

  const handleFocusOut = (event: React.FocusEvent<HTMLSpanElement>) => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !rootRef.current?.contains(next)) close();
  };

  const handleKeyDown = (_event: KeyboardEvent<HTMLSpanElement>) => {
    // Escape handled globally when open; kept for clarity/locality.
  };

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.96, y: below ? -4 : 4 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: below ? -4 : 4 },
        transition: { duration: 0.16, ease: 'easeOut' as const },
      };

  return (
    <span
      ref={rootRef}
      className="tech-entry"
      data-name={tech.name}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={openPopover}
      onBlur={handleFocusOut}
      onKeyDown={handleKeyDown}
    >
      <motion.button
        ref={triggerRef}
        type="button"
        aria-label={tech.name}
        aria-expanded={open}
        aria-controls={popId}
        aria-describedby={tech.note ? `${popId}-note` : undefined}
        className="tech-trigger"
        onClick={handleTriggerClick}
        whileHover={reduceMotion ? undefined : { y: -1, scale: 1.03 }}
        whileFocus={reduceMotion ? undefined : { y: -1, scale: 1.03 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <img className="tech-mark" src={tech.icon} alt="" width={28} height={28} aria-hidden="true" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.span
            ref={popRef}
            id={popId}
            className={`tech-pop${below ? ' below' : ''}`}
            role="tooltip"
            style={{ left: position.left, ['--tip' as string]: `${position.tip}px` }}
            {...motionProps}
          >
            {tech.url ? (
              <a
                className="tech-info"
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${tech.name} official site, ${domainOf(tech.url)} (opens in a new tab)`}
              >
                <strong>{tech.name}</strong>
                <span className="tech-domain">
                  {domainOf(tech.url)}
                  <svg viewBox="0 0 16 16" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 13 13 3M4 3h9v9" />
                  </svg>
                </span>
              </a>
            ) : (
              <span className="tech-info">
                <strong>{tech.name}</strong>
                {tech.note ? <span id={`${popId}-note`}>{tech.note}</span> : null}
              </span>
            )}
          </motion.span>
        )}
      </AnimatePresence>
      {/* Printable resume keeps text skills; this keeps text available for print only. */}
      <span className="sr-only print:not-sr-only">{tech.name}</span>
    </span>
  );
}
