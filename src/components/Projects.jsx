import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const projectsData = [
  {
    id: 1,
    title: 'ATC Academy',
    shortDesc: 'LMS & Student Management System',
    longDesc: 'A multi-tenant academic management platform for a multi-branch academy, with fully isolated data per branch, role-based dashboards for 5 user types (owners, admins, teachers, accountants, students), and modules for courses, scheduling, attendance, financial tracking and real-time notifications.',
    images: [
      '/projects/Atc/Home.webp',
      '/projects/Atc/Dashbord.webp',
      '/projects/Atc/Login.webp',
      '/projects/Atc/depatments.webp'
    ],
    stats: '5,000+ users',
    techStack: ['React.js', 'Node.js', 'MySQL', 'Socket.io', 'VPS / JWT'],
    categories: ['Full Stack'],
    demoLink: 'https://lms-atc-academy.com/',
    codeLink: 'https://github.com/islamsaeed597/ats-academic-erp'
  },
  {
    id: 2,
    title: 'Sheshinstor',
    shortDesc: 'Comprehensive Women\'s E-Commerce',
    longDesc: 'An all-in-one e-commerce system dedicated to women\'s fashion and cosmetics. Built as a fully integrated platform, it features a robust multi-role architecture with dedicated portals and workflows for Users, Admins, and Employees.',
    images: [
      '/projects/Sheshinstor/login.webp',
      '/projects/Sheshinstor/Hero.webp',
      '/projects/Sheshinstor/Sections.webp',
      '/projects/Sheshinstor/Proudect.webp',
      '/projects/Sheshinstor/admin.webp',
      '/projects/Sheshinstor/Loading.webp'
    ],
    stats: '2,000+ customers',
    techStack: ['React.js', 'Express.js', 'MySQL', 'JWT', 'Socket.io', 'VPS'],
    categories: ['Full Stack', 'E-Commerce'],
    demoLink: '',
    codeLink: 'https://github.com/islamsaeed597/sheshine'
  },
  {
    id: 3,
    title: 'Rently',
    shortDesc: 'Smart Rental Platform',
    longDesc: 'A modern, full-stack rental marketplace platform designed to connect renters and owners. It features Smart KYC with automated Egyptian National ID verification using OCR, an AI chatbot powered by Gemini, real-time chat via WebSockets, and advanced database optimization reducing API response times by ~40%. The live demo has one-click logins and simulates the ID check.',
    images: [
      '/projects/Rently/live-home.webp',
      '/projects/Rently/live-search.webp',
      '/projects/Rently/live-product.webp',
      '/projects/Rently/live-login.webp'
    ],
    stats: '40% faster APIs',
    techStack: ['React.js', 'Node.js', 'Socket.io', 'Gemini AI', 'OCR'],
    categories: ['SaaS', 'Full Stack'],
    demoLink: 'https://rently-marketplace.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/Rently'
  },
  {
    id: 7,
    title: 'Mizan POS',
    shortDesc: 'Full Stack Point of Sale & Inventory',
    longDesc: 'A full-stack, Arabic right-to-left point of sale and inventory system for a grocery shop, powered by a Firebase backend (Firestore & Auth). Sell by search or barcode, track shelf and carton stock, handle full or partial returns, manage customer and supplier balances, and review sales and profit reports.',
    images: [
      '/projects/Mizan/dashboard.webp',
      '/projects/Mizan/pos.webp',
      '/projects/Mizan/inventory.webp',
      '/projects/Mizan/reports.webp'
    ],
    stats: 'Arabic RTL · Firebase',
    techStack: ['React.js', 'Firebase', 'Firestore', 'React Router', 'Tailwind CSS', 'Chart.js'],
    categories: ['Full Stack'],
    demoLink: 'https://mizan-pos-app.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/mizan-pos',
    codeLabel: 'Source Code'
  },
  {
    id: 8,
    title: 'Hamaad Logistics',
    shortDesc: 'Full Stack Delivery Management Platform',
    longDesc: 'A full-stack Arabic operations dashboard and merchant portal for a local courier company, backed by Firebase (Firestore & Auth). Create and assign shipments, manage couriers, follow the fleet on a map, track waybills, and analyze delivery and revenue metrics.',
    images: [
      '/projects/Hamaad/admin.webp',
      '/projects/Hamaad/map.webp',
      '/projects/Hamaad/analytics.webp'
    ],
    stats: 'Fleet map · Firebase',
    techStack: ['React.js', 'Firebase', 'Firestore', 'Leaflet', 'Recharts', 'Tailwind CSS'],
    categories: ['Full Stack'],
    demoLink: 'https://hamaad-logistics.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/hamaad-logistics',
    codeLabel: 'Source Code'
  },
  {
    id: 9,
    title: 'SORA Stays',
    shortDesc: 'Home Booking Site',
    longDesc: 'A booking site for architect-designed homes. Guests search, filter and compare stays, then book dates with the total worked out as they choose. An admin area covers homes, reservations and payments.',
    images: [
      '/projects/Sora/home.webp',
      '/projects/Sora/properties.webp',
      '/projects/Sora/property.webp',
      '/projects/Sora/admin.webp'
    ],
    stats: 'Guest + admin',
    techStack: ['React.js', 'React Router', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    categories: ['Full Stack'],
    demoLink: 'https://sora-stays-app.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/sora-stays',
    codeLabel: 'Source Code'
  },
  {
    id: 10,
    title: 'KOVA / 26',
    shortDesc: 'Online Clothing Store',
    longDesc: 'A clothing store with the full shopping flow: catalogue filters, sizes and colours, favourites, promo codes, checkout and order tracking, plus an admin area for products and orders.',
    images: [
      '/projects/Kova/home.webp',
      '/projects/Kova/catalog.webp',
      '/projects/Kova/product.webp',
      '/projects/Kova/admin.webp'
    ],
    stats: 'Full checkout',
    techStack: ['React.js', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary'],
    categories: ['Full Stack', 'E-Commerce'],
    demoLink: 'https://kova-store-app.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/kova-store',
    codeLabel: 'Source Code'
  },
  {
    id: 11,
    title: 'HireStack',
    shortDesc: 'Tech Job Board',
    longDesc: 'A job board for engineering, design and AI roles. People search, filter and save roles, apply, and follow each application from first review to offer. Hiring teams post and edit roles and read simple analytics.',
    images: [
      '/projects/HireStack/home.webp',
      '/projects/HireStack/jobs.webp',
      '/projects/HireStack/details.webp',
      '/projects/HireStack/applications.webp',
      '/projects/HireStack/dashboard.webp'
    ],
    stats: 'Apply + track',
    techStack: ['React.js', 'React Router', 'Tailwind CSS', 'Vite'],
    categories: ['Front-end'],
    demoLink: 'https://hirestack-jobs.vercel.app',
    codeLink: 'https://github.com/islamsaeed597/hirestack',
    codeLabel: 'Source Code'
  },
  {
    id: 4,
    title: 'De7ket-baby',
    shortDesc: 'E-Commerce Platform',
    longDesc: 'Full-stack e-commerce store with an admin dashboard for products, orders and customers, plus payment integration, live chat and a responsive UI.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAidyl663d9p4b12-V2fuA6M3G-D_U_wGBEP459iGKevaeskkxBGlG_YqdWNbO3N0J1cN1bkJKy0qkfL4J7QiS-A-X-GzJdLOFhBNaZgRavfqljHHll8o8jCmYxEQH6HAI23GCl1RunkH-5ZM6IohsSnpq992McVf_Xjvg58plfb7DziiS0fqqiO85zrLFfo5D6BnQECBTioRpRId2zN5EZyxzt9fBwmI4ct6ZimQ5gwE_D8LJD_tWRCsRwX40ATUT8ruw-HZIoE4gO'],
    stats: 'Payments + live chat',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    categories: ['E-Commerce'],
    demoLink: '',
    codeLink: 'https://github.com/islamsaeed597/de7ket-baby'
  },
  {
    id: 5,
    title: 'Leon Template',
    shortDesc: 'Modern HTML/CSS Landing Page',
    longDesc: 'A fully responsive, clean, and modern template built with pure HTML5, CSS3, and Vanilla JavaScript, demonstrating strong foundational web design skills and pixel-perfect layout implementation.',
    images: [
      '/projects/Leon/Home.webp',
      '/projects/Leon/servicse.webp',
      '/projects/Leon/pr.webp'
    ],
    stats: 'UI / UX',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    categories: ['Front-end'],
    demoLink: 'https://islamsaeed597.github.io/Leon/',
    codeLink: 'https://github.com/islamsaeed597/Leon'
  },
  {
    id: 6,
    title: 'Kasper Template',
    shortDesc: 'Creative HTML/CSS Landing Page',
    longDesc: 'A responsive and elegantly designed template built with pure HTML and CSS, showcasing a keen eye for layout, typography, and modern UI/UX principles.',
    images: [
      '/projects/Kasper/Home.webp',
      '/projects/Kasper/About.webp',
      '/projects/Kasper/skills.webp'
    ],
    stats: 'UI / UX',
    techStack: ['HTML5', 'CSS3'],
    categories: ['Front-end'],
    demoLink: 'https://islamsaeed597.github.io/Kasper/',
    codeLink: 'https://github.com/islamsaeed597/Kasper'
  }
];

const categories = ['All', 'Full Stack', 'Front-end', 'E-Commerce', 'SaaS'];

const AUTOPLAY_MS = 4500;

const Gallery = ({ project }) => {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: null });
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const total = project.images.length;
  const go = (step) =>
    setSlide((s) => ({ index: (s.index + step + total) % total, previous: s.index }));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Advance only while on screen and not being hovered or focused, and only
  // once the next image has loaded, so the fade never reveals an empty box.
  useEffect(() => {
    if (total < 2 || isPaused || !isVisible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      const next = ref.current.querySelectorAll('img')[(index + 1) % total];
      if (document.hidden || !next.complete) return;
      setSlide({ index: (index + 1) % total, previous: index });
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [index, isPaused, isVisible, total]);

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="group relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-bg-soft">
        {project.images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === index ? `${project.title}, screen ${i + 1} of ${total}` : ''}
            aria-hidden={i !== index}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-top ${
              i === index ? 'z-10 animate-slide-fade' : i === previous ? '' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {total > 1 && (
        <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted">
          <span>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-fg cursor-pointer"
            >
              <ChevronLeft size={15} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-fg cursor-pointer"
            >
              <ChevronRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ProjectRow = ({ project, number, flip }) => {
  const codeLabel =
    project.codeLabel || (project.categories.includes('Front-end') ? 'Source code' : 'Case study');

  return (
    <ScrollReveal as="article" className="border-t border-line py-12 md:py-16">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
          <Gallery project={project} />
        </div>

        <div className={`flex flex-col md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
          <div className="flex items-baseline justify-between font-mono text-xs text-muted">
            <span>{number}</span>
            <span className="text-accent">{project.stats}</span>
          </div>

          <h3 className="mt-5 font-display text-3xl leading-tight tracking-tight md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-1 text-muted">{project.shortDesc}</p>

          <p className="mt-6 leading-relaxed">{project.longDesc}</p>

          <p className="mt-6 font-mono text-xs leading-6 text-muted">
            {project.techStack.join(' / ')}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium md:mt-auto md:pt-8">
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-fg pb-0.5 transition-colors hover:border-accent hover:text-accent"
              >
                Live site
                <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-line pb-0.5 text-muted transition-colors hover:border-fg hover:text-fg"
              >
                {codeLabel}
                <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = projectsData.filter(
    (p) => activeCategory === 'All' || p.categories.includes(activeCategory)
  );

  return (
    <section id="projects" className="container-page py-24 md:py-36">
      <SectionHeader index="02" label="Selected work" title="Things I've built and shipped.">
        <p>Production apps for real clients, plus a few smaller builds from along the way.</p>
      </SectionHeader>

      <div
        role="tablist"
        aria-label="Filter projects"
        className="-mt-4 mb-10 flex flex-wrap gap-x-6 gap-y-2 text-sm md:mb-12"
      >
        {categories.map((category) => {
          const count =
            category === 'All'
              ? projectsData.length
              : projectsData.filter((p) => p.categories.includes(category)).length;
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer border-b pb-1 transition-colors ${
                isActive
                  ? 'border-accent text-fg'
                  : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {category}
              <sup className="ml-1 font-mono text-[10px]">{count}</sup>
            </button>
          );
        })}
      </div>

      <div className="border-b border-line">
        {filtered.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            number={String(i + 1).padStart(2, '0')}
            flip={i % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
