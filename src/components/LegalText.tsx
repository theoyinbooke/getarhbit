export function Section({ title, id, children }: { title?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      {title && <h2 className="text-2xl font-bold text-text mb-4 mt-10">{title}</h2>}
      {children}
    </section>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-text mb-2 mt-6">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-text-secondary leading-relaxed mb-4">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc list-outside pl-6 mb-4 space-y-2 text-text-secondary leading-relaxed">
      {children}
    </ul>
  );
}

export function OL({ children }: { children: React.ReactNode }) {
  return (
    <ol className="list-decimal list-outside pl-6 mb-4 space-y-2 text-text-secondary leading-relaxed">
      {children}
    </ol>
  );
}

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-lavender hover:underline">
      {children}
    </a>
  );
}

export function Mail({ to, subject }: { to: string; subject?: string }) {
  const href = subject ? `mailto:${to}?subject=${encodeURIComponent(subject)}` : `mailto:${to}`;
  return (
    <a href={href} className="text-lavender hover:underline">
      {to}
    </a>
  );
}
