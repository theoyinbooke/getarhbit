export function Section({ title, id, children }: { title?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      {title && <h2 className="font-display mb-4 text-[30px] leading-[1.15] text-text">{title}</h2>}
      {children}
    </section>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-2 mt-7 text-[17px] font-semibold text-text">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 leading-[1.7] text-text-secondary">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mb-4 list-outside list-disc space-y-2 pl-6 leading-[1.7] text-text-secondary marker:text-lavender">
      {children}
    </ul>
  );
}

export function OL({ children }: { children: React.ReactNode }) {
  return (
    <ol className="mb-4 list-outside list-decimal space-y-2 pl-6 leading-[1.7] text-text-secondary marker:text-text-light">
      {children}
    </ol>
  );
}

const linkClass = "text-lavender-ink underline decoration-lavender/40 underline-offset-[3px] hover:decoration-lavender-ink";

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export function Mail({ to, subject }: { to: string; subject?: string }) {
  const href = subject ? `mailto:${to}?subject=${encodeURIComponent(subject)}` : `mailto:${to}`;
  return (
    <a href={href} className={linkClass}>
      {to}
    </a>
  );
}

export function InLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}
