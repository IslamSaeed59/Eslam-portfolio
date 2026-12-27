import { useEffect, useRef, useState } from 'react';

const CODE = `const eslam = {
  role: 'Full Stack Developer',
  based: 'Cairo, Egypt',
  stack: ['React', 'Node.js', 'Express',
          'MySQL', 'MongoDB', 'Firebase'],
  shipped: 8,
  users: '10,000+',
  available: true,
};

eslam.build('your next project');`;

const Terminal = () => {
  const [length, setLength] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? CODE.length : 0
  );
  const ref = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let i = 0;
    let deleting = false;
    let timeout;
    let visible = true;

    const loop = () => {
      if (!visible) return;
      if (deleting) {
        i = Math.max(0, i - 4);
        setLength(i);
        if (i === 0) {
          deleting = false;
          timeout = setTimeout(loop, 600);
        } else {
          timeout = setTimeout(loop, 12);
        }
      } else if (i < CODE.length) {
        i = Math.min(CODE.length, i + 2);
        setLength(i);
        timeout = setTimeout(loop, 40);
      } else {
        deleting = true;
        timeout = setTimeout(loop, 5000);
      }
    };

    // Only animate while on screen, so it never competes with scrolling elsewhere.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      clearTimeout(timeout);
      if (visible) loop();
    });
    if (ref.current) observer.observe(ref.current);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  return (
    <figure
      ref={ref}
      className="overflow-hidden rounded-md border border-line bg-bg-soft"
      aria-label="Code snippet describing Eslam"
    >
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>~/eslam.js</span>
        <span>JavaScript</span>
      </figcaption>
      <pre className="m-0 min-h-[300px] overflow-hidden whitespace-pre-wrap p-5 font-mono text-[13px] leading-6 text-fg">
        {CODE.substring(0, length)}
        <span className="animate-blink ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] bg-accent" />
      </pre>
    </figure>
  );
};

export default Terminal;
