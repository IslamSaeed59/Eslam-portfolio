const SectionHeader = ({ index, label, title, children }) => (
  <header className="mb-14 md:mb-20">
    <div className="flex items-center gap-4 border-t border-line pt-5 font-mono text-xs uppercase tracking-[0.14em] text-muted">
      <span className="text-accent">{index}</span>
      <span>{label}</span>
    </div>
    <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
      <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tight md:col-span-7 md:text-6xl">
        {title}
      </h2>
      {children && (
        <div className="text-muted md:col-span-5 md:pb-2">{children}</div>
      )}
    </div>
  </header>
);

export default SectionHeader;
