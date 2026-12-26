import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const jobs = [
  {
    period: 'Jun 2024 — Present',
    role: 'Freelance Full Stack Developer',
    place: 'Self-employed, multiple clients',
    points: [
      'Architected and deployed 4 production-grade full-stack applications serving a combined 7,000+ active users.',
      'Designed RESTful APIs with JWT authentication, RBAC, and real-time Socket.io communication.',
      'Integrated the Fawry payment gateway, a Google Gemini–powered assistant, and Cloudinary media uploads.',
      'Cut average API response time by ~40% on a live marketplace through indexing and server-side pagination.',
      'Managed the full VPS deployment lifecycle (Nginx, PM2, SSL), server configuration, and ongoing maintenance.',
    ],
  },
  {
    period: 'Jan 2025 — Present',
    role: 'ICT & Programming Teacher, School Systems Administrator',
    place: 'Creatives International Schools',
    points: [
      'Teach ICT and Computer Science (Python, web development, AP Computer Science) to Grades 7, 10, 11 and 12 in the American Diploma program; designed the programming curriculum.',
      "Since Dec 2025, administer the school's EduPage platform end to end and provide technical support and training to staff.",
    ],
  },
  {
    period: 'Jun 2022 — Present',
    role: 'Programming Instructor',
    place: 'ICT Academy',
    points: [
      'Trained 550+ students in web development fundamentals through online and onsite sessions.',
      'Taught HTML, CSS, JavaScript, React.js, Python, OOP, and problem-solving techniques.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="container-page py-24 md:py-36">
    <SectionHeader index="03" label="Experience" title="Where I've been working." />

    <ol>
      {jobs.map((job) => (
        <ScrollReveal
          as="li"
          key={job.role}
          className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-4">
            <p className="font-mono text-xs text-muted">{job.period}</p>
            <p className="mt-2 text-sm">{job.place}</p>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-display text-2xl leading-snug md:text-3xl">{job.role}</h3>
            <ul className="mt-5 space-y-3 text-muted">
              {job.points.map((point) => (
                <li key={point} className="relative pl-5 leading-relaxed">
                  <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      ))}
    </ol>
  </section>
);

export default Experience;
