import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import Typewriter from './Typewriter';
import Terminal from './Terminal';

const Hero = () => {
  return (
    <section id="home" className="container-page pt-16 pb-20 md:pt-28 md:pb-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Available for work
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} strokeWidth={1.5} />
              Cairo, Egypt
            </span>
          </div>

          <h1 className="mt-8 font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">
            Eslam Saeed builds web apps people use{' '}
            <em className="font-normal italic text-accent">every day.</em>
          </h1>

          <div className="mt-6 min-h-[1.6em]">
            <Typewriter />
          </div>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            2.5+ years of freelance work, eight production apps and 10,000+ active users.
            I work end to end with React.js, Node.js/Express.js, MySQL/MongoDB and Firebase,
            from database design and REST APIs to Linux VPS deployment. I&apos;ve also taught
            programming to 550+ students.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              See selected work
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="/Eslam_Saeed_CV.pdf"
              download="Eslam-Saeed-FullStack-Developer-CV.pdf"
              className="inline-flex items-center gap-2 border-b border-fg pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Download CV
              <ArrowDown size={14} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Terminal />
        </div>
      </div>
    </section>
  );
};

export default Hero;
