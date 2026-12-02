import { SiteHeader, SiteFooter } from "@/components/Site";

export default function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader compact />
      <main className="pb-24 pt-16 md:pt-24">
        <div className="mx-auto max-w-[44rem] px-6">
          <h1 className="font-display text-[44px] leading-[1.05] text-text md:text-[56px]">{title}</h1>
          <p className="mt-4 text-[14px] text-text-light">Last updated {lastUpdated}</p>
          <div className="mt-12 text-[17px]">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
