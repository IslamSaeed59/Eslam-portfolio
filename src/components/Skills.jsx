import { Brain, Monitor, Server, Wrench } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const groups = [
  {
    icon: Monitor,
    title: 'Frontend',
    note: 'Interfaces that stay fast and readable on any screen.',
    core: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive design'],
    extra: ['Redux', 'Bootstrap', 'Framer Motion', 'Shadcn UI', 'Axios', 'Figma'],
  },
  {
    icon: Server,
    title: 'Backend',
    note: 'APIs, auth and data models that hold up under real traffic.',
    core: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'RESTful APIs'],
    extra: ['Socket.io', 'JWT / bcrypt', 'Mongoose', 'Sequelize', 'CORS'],
  },
  {
    icon: Wrench,
    title: 'Production',
    note: 'Deploying and running apps: Linux VPS, Nginx, PM2 and SSL.',
    core: ['VPS & Cloud (Hostinger, Vercel, Render)', 'RBAC & OTP', 'Payment integration'],
    extra: ['Fawry', 'Firebase', 'Cloudinary', 'Git / GitHub', 'Postman'],
  },
  {
    icon: Brain,
    title: 'AI integration',
    note: 'AI features inside real products, backed by a B.Sc. in Artificial Intelligence.',
    core: ['Google Gemini API', 'OCR national-ID verification', 'Python'],
    extra: ['TensorFlow', 'Scikit-Learn', 'Prompt engineering', 'HCIA-AI'],
  },
];

const Skills = () => (
  <section id="skills" className="container-page py-24 md:py-36">
    <SectionHeader index="01" label="Skills" title="The tools I reach for.">
      <p>
        Mostly JavaScript, front to back. The list below is what I use on paid work, not
        everything I&apos;ve touched once.
      </p>
    </SectionHeader>

    <div>
      {groups.map(({ icon: Icon, title, note, core, extra }) => (
        <ScrollReveal
          key={title}
          className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <Icon size={18} strokeWidth={1.5} className="text-accent" />
              <h3 className="font-display text-2xl">{title}</h3>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">{note}</p>
          </div>
          <div className="md:col-span-8">
            <ul className="flex flex-wrap gap-2">
              {core.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-fg/25 px-3.5 py-1.5 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-xs leading-6 text-muted">
              {extra.join('  ·  ')}
            </p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default Skills;
