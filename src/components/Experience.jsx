import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const jobs = [
  {
    period: 'Jun 2024 — Present',
    role: 'Freelance Full Stack Developer',
    place: 'Self-employed, multiple clients',
    points: [
      'Built and deployed 8 production full-stack web apps for clients across education, e-commerce, rentals, retail and delivery, serving 10,000+ active users combined.',
      {
        lead: 'ATC Academy:',
        text: 'a multi-tenant platform across 3 branches serving 5,000+ users, with 5 RBAC dashboards, a 10-second rotating QR attendance system, and full financial tracking.',
      },
      {
        lead: 'Rently:',
        text: 'a live rental marketplace in Alexandria with 20-second OCR national ID verification, strict email OTP, an in-app wallet, Google Gemini AI, and Socket.io chat. Indexing and pagination cut API latency by ~40%.',
      },
      {
        lead: 'Sheshinstor, KOVA, De7ket-baby and SORA Stays:',
        text: 'three e-commerce platforms (including 2,000+ customers and 1,500+ orders with real-time Socket.io inventory sync) and a 200+ property booking site with double-booking prevention.',
      },
      {
        lead: 'Mizan POS and Hamaad Logistics:',
        text: 'Arabic Firebase business systems — a POS managing 2,500+ SKUs and 1,000+ invoices, and a courier platform handling 80–160 daily shipments across 10 couriers with live map tracking.',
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
