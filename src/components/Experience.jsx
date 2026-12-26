import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const jobs = [
  {
    period: 'Jun 2024 — Present',
    role: 'Freelance Full Stack Developer',
    place: 'Self-employed, multiple clients',
    points: [
      'Built 8 full-stack web apps for education, e-commerce, rentals, retail and delivery. Four run in production, with 7,000+ active users combined.',
      {
        lead: 'ATC Academy:',
        text: 'a platform for a multi-branch academy with 5,000+ users, separate data for each branch and dashboards for 5 roles.',
      },
      {
        lead: 'Rently:',
        text: 'a rental marketplace with live chat, a Google Gemini assistant and national ID checks. Indexing and server-side pagination cut average API response time by ~40%.',
      },
      {
        lead: 'Sheshinstor, KOVA, De7ket-baby and SORA Stays:',
        text: 'three online stores and a home-booking site, each with its own admin area.',
      },
      {
        lead: 'Mizan POS and Hamaad Logistics:',
        text: 'Arabic business systems. One runs shop sales, stock and profit reports; the other handles shipments, couriers and merchants.',
      },
      'Handle each project end to end: database design, REST APIs, JWT login and user roles, Fawry payments, and VPS deployment with Nginx, PM2 and SSL.',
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
                <li key={point.lead ?? point} className="relative pl-5 leading-relaxed">
                  <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" />
                  {point.lead && <span className="font-medium text-fg">{point.lead} </span>}
                  {point.text ?? point}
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
