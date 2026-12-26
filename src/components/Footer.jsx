import { ArrowUp } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-line">
    <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-lg text-fg">Eslam Saeed</span>
        <span className="font-mono text-xs">© {new Date().getFullYear()}</span>
      </div>
      <p>Full stack developer based in Cairo, Egypt.</p>
      <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
        Back to top
        <ArrowUp size={14} strokeWidth={1.5} />
      </a>
    </div>
  </footer>
);

export default Footer;
