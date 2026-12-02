import Image from "next/image";
import Link from "next/link";

export const APP_STORE_URL = "https://apps.apple.com/app/arhbit/id6760606582";
export const CARE_START_URL = "https://cool-wolverine-438.convex.site/care/start";

export function BrandLink({ size = 28 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Arhbit home">
      <Image src="/brand/mark.png" alt="" width={Math.round(size * 1.5)} height={size} priority />
      <span className="text-[19px] font-semibold tracking-[-0.01em] text-text">Arhbit</span>
    </Link>
  );
}

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-divider">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <BrandLink />
        <nav className="flex items-center gap-7 text-[15px] text-text-secondary">
          {!compact && (
            <>
              <Link href="/#habits" className="hidden md:inline hover:text-text">Habits</Link>
              <Link href="/#partners" className="hidden md:inline hover:text-text">Partners</Link>
              <Link href="/#shield" className="hidden md:inline hover:text-text">Shield</Link>
              <Link href="/#care" className="hidden md:inline hover:text-text">For counsellors</Link>
            </>
          )}
          <a
            href={APP_STORE_URL}
            className="rounded-full bg-text px-4 py-2 text-[14px] font-medium text-cream hover:bg-black"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}

export function AppStoreButton({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href={APP_STORE_URL}
      className={`inline-flex h-12 items-center gap-2.5 rounded-xl px-5 ${
        onDark ? "bg-cream text-text hover:bg-white" : "bg-text text-cream hover:bg-black"
      }`}
    >
      <AppleGlyph />
      <span className="text-left leading-none">
        <span className="block text-[11px] opacity-75">Download on the</span>
        <span className="mt-1 block text-[17px] font-semibold tracking-[-0.01em]">App Store</span>
      </span>
    </a>
  );
}

export function AndroidNote({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={`text-[14px] leading-snug ${onDark ? "text-cream/70" : "text-text-light"}`}>
      Android: coming to Google Play.
      <br />
      Now in closed testing.
    </span>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-divider bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandLink size={24} />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-text-secondary">
            Small steps. Lasting habits.
          </p>
        </div>
        <FooterColumn title="App">
          <a href={APP_STORE_URL}>App Store</a>
          <Link href="/#shield">Arhbit Shield</Link>
          <Link href="/#care">Arhbit Care</Link>
        </FooterColumn>
        <FooterColumn title="Legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/delete-account">Delete your account</Link>
        </FooterColumn>
        <FooterColumn title="Contact">
          <a href="mailto:support@arhbit.com">support@arhbit.com</a>
          <a href="mailto:privacy@arhbit.com">privacy@arhbit.com</a>
        </FooterColumn>
      </div>
      <div className="mx-auto max-w-6xl border-t border-divider px-6 py-6 text-[13px] text-text-light">
        &copy; {new Date().getFullYear()} Agnosys Health Inc. Arhbit is not a medical service and
        doesn&apos;t replace professional care.
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 text-[13px] font-medium text-text">{title}</div>
      <div className="flex flex-col gap-2 text-[15px] text-text-secondary [&_a:hover]:text-text">
        {children}
      </div>
    </div>
  );
}

function AppleGlyph() {
  return (
    <svg width="20" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.97 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
    </svg>
  );
}
