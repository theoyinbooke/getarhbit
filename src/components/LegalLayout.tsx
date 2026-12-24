import { Children, isValidElement } from "react";
import { SiteHeader, SiteFooter } from "@/components/Site";
import { sectionId } from "@/components/LegalText";

export default function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  // The list on the left is every titled <Section> on the page.
  const sections = Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ title?: string; id?: string }>(child) || !child.props.title) return [];
    return [{ title: child.props.title, id: child.props.id ?? sectionId(child.props.title) }];
  });

  return (
    <>
      <SiteHeader />
      <main className="legal wrap">
        <h1>{title}</h1>
        <p className="sub">Updated {lastUpdated}</p>
        <div className="legal-grid">
          <nav className="legal-nav" aria-label="On this page">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </nav>
          <div>{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
