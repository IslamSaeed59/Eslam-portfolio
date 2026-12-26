import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const EMAIL = 'islamsaeed597@gmail.com';

const channels = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'Phone', value: '+20 102 623 7058', href: 'tel:+201026237058' },
  { label: 'LinkedIn', value: 'eslam-saeed', href: 'https://www.linkedin.com/in/eslam-saeed-b70955317', external: true },
  { label: 'GitHub', value: 'islamsaeed597', href: 'https://github.com/islamsaeed597', external: true },
];

const handleSubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = `Portfolio inquiry from ${data.get('name')}`;
  const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const fieldClass =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-fg placeholder:text-muted/60 outline-none transition-colors focus:border-fg';

const Contact = () => (
  <section id="contact" className="container-page py-24 md:py-36">
    <SectionHeader index="05" label="Contact" title="Have a project in mind? Let's talk.">
      <p>Open to full stack roles, onsite in Cairo or remote, and to selected freelance projects.</p>
    </SectionHeader>

    <div className="grid gap-16 md:grid-cols-12 md:gap-10">
      <ScrollReveal className="md:col-span-5">
        <ul>
          {channels.map((c) => (
            <li key={c.label} className="border-t border-line last:border-b">
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{c.label}</span>
                <span className="flex min-w-0 items-center gap-2">
                  <span className="truncate transition-colors group-hover:text-accent">{c.value}</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </ScrollReveal>

      <ScrollReveal className="md:col-span-6 md:col-start-7" delay={100}>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm text-muted">Your name</span>
              <input name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className={fieldClass} />
            </label>
            <label className="block">
              <span className="text-sm text-muted">Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={fieldClass} />
            </label>
          </div>
          <label className="block">
            <span className="text-sm text-muted">What are you working on?</span>
            <textarea name="message" rows="4" required placeholder="A few lines about the project, timeline and budget." className={`${fieldClass} resize-none`} />
          </label>
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85 cursor-pointer"
          >
            Send message
            <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      </ScrollReveal>
    </div>
  </section>
);

export default Contact;
