export const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");

export function Section({ title, id, children }: { title?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id ?? (title && sectionId(title))}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3>{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul>{children}</ul>;
}

export function OL({ children }: { children: React.ReactNode }) {
  return <ol>{children}</ol>;
}

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Mail({ to, subject }: { to: string; subject?: string }) {
  return <a href={subject ? `mailto:${to}?subject=${encodeURIComponent(subject)}` : `mailto:${to}`}>{to}</a>;
}

export function InLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href}>{children}</a>;
}
