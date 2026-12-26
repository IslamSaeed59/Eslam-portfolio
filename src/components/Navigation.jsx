import { useEffect, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const links = [
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const CV_PATH = '/Eslam_Saeed_CV.pdf';
const CV_NAME = 'Eslam-Saeed-FullStack-Developer-CV.pdf';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full bg-bg transition-[border-color] duration-300 border-b ${
        scrolled || isOpen ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="group flex items-baseline gap-2">
          <span className="font-display text-xl tracking-tight">Eslam Saeed</span>
          <span className="hidden font-mono text-[11px] text-muted sm:inline">/ full stack</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`transition-colors ${
                    active === id ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href={CV_PATH}
              download={CV_NAME}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              Resume
              <ArrowDown size={14} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-fg cursor-pointer"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="animate-fade-in border-t border-line bg-bg md:hidden">
          <ul className="container-page flex flex-col py-4">
            {links.map(({ id, label }, i) => (
              <li key={id} className="border-b border-line last:border-0">
                <a
                  href={`#${id}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline justify-between py-4"
                >
                  <span className="font-display text-2xl">{label}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={CV_PATH}
                download={CV_NAME}
                onClick={() => setIsOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg py-3 text-sm font-medium text-bg"
              >
                Download resume
                <ArrowDown size={14} strokeWidth={1.75} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
