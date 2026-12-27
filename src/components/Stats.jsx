import ScrollReveal from './ScrollReveal';

const stats = [
  { value: '2.5+', label: 'Years shipping freelance work' },
  { value: '08', label: 'Apps running in production' },
  { value: '10k+', label: 'Active users across them' },
  { value: '550+', label: 'Students taught to code' },
];

const Stats = () => (
  <section className="container-page" aria-label="At a glance">
    <ScrollReveal className="grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-bg px-5 py-8 first:pl-0 md:px-7 md:py-10 [&:nth-child(3)]:pl-0 md:[&:nth-child(3)]:pl-7">
          <div className="font-mono text-4xl tracking-tight md:text-5xl">{s.value}</div>
          <p className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</p>
        </div>
      ))}
    </ScrollReveal>
  </section>
);

export default Stats;
