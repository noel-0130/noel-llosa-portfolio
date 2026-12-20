import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { MailIcon } from './Icons';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = links
      .map((link) => ({ href: link.href, el: document.querySelector(link.href) }))
      .filter((item): item is { href: string; el: Element } => item.el instanceof Element);

    const onScroll = () => {
      let current = '';
      for (const section of sections) {
        if (section.el.getBoundingClientRect().top < window.innerHeight * 0.36) current = section.href;
      }
      if (window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 12 && sections.length) {
        current = sections[sections.length - 1].href;
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        (document.querySelector('.menu') as HTMLButtonElement | null)?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const nav = document.querySelector('nav[aria-label="Main"]');
      if (nav && !nav.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header>
      <nav className="wrapper" aria-label="Main">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <i />
          </span>
          {profile.name}
        </a>
        <div className={`links${open ? ' show' : ''}`} id="navlinks">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href={`mailto:${profile.email}`} className="btn dark">
          <MailIcon />
          Email me
        </a>
        <button
          className="menu"
          type="button"
          aria-controls="navlinks"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <i />
          <i />
        </button>
      </nav>
    </header>
  );
}
