import { Award, GraduationCap, Languages } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const learning = [
  { icon: GraduationCap, title: 'B.Sc. Artificial Intelligence', meta: 'Egyptian Russian University', year: '2024' },
  { icon: Award, title: 'HCIA-AI Certification', meta: 'Huawei', year: '' },
  { icon: Award, title: 'Python Programming', meta: 'HackerRank', year: '' },
];

const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional working proficiency' },
];

const Education = () => (
  <section id="education" className="container-page py-24 md:py-36">
    <SectionHeader index="04" label="Education" title="Study, certificates and languages." />

    <div className="grid gap-16 md:grid-cols-12 md:gap-10">
      <ScrollReveal className="md:col-span-7">
        <ul>
          {learning.map(({ icon: Icon, title, meta, year }) => (
            <li key={title} className="flex items-start gap-4 border-t border-line py-6">
              <Icon size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-accent" />
              <div className="flex-1">
                <h3 className="font-display text-xl">{title}</h3>
                <p className="mt-1 text-sm text-muted">{meta}</p>
              </div>
              {year && <span className="font-mono text-xs text-muted">{year}</span>}
            </li>
          ))}
        </ul>
      </ScrollReveal>

      <ScrollReveal className="md:col-span-5" delay={100}>
        <div className="flex items-center gap-3 border-t border-line pt-6">
          <Languages size={18} strokeWidth={1.5} className="text-accent" />
          <h3 className="font-display text-xl">Languages</h3>
        </div>
        <dl className="mt-6 space-y-5">
          {languages.map((l) => (
            <div key={l.name} className="flex items-baseline justify-between gap-6 border-b border-dashed border-line pb-4">
              <dt>{l.name}</dt>
              <dd className="text-right font-mono text-xs text-muted">{l.level}</dd>
            </div>
          ))}
        </dl>
      </ScrollReveal>
    </div>
  </section>
);

export default Education;
