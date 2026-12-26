import { useEffect, useState } from 'react';

const texts = [
  'Full Stack Developer',
  'React.js & Node.js Developer',
  'Shipping production web apps',
];

const Typewriter = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    let timeout;

    if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }, 300);
    } else {
      timeout = setTimeout(
        () => setCharIndex((c) => c + (isDeleting ? -1 : 1)),
        isDeleting ? 35 : 70
      );
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <span className="font-mono text-sm text-muted">
      <span className="text-accent">$</span> {texts[textIndex].substring(0, charIndex)}
      <span className="animate-blink ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] bg-fg/70" />
    </span>
  );
};

export default Typewriter;
