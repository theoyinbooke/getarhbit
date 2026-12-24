import Link from "next/link";

export const APP_STORE_URL = "https://apps.apple.com/app/arhbit/id6760606582";
export const CARE_START_URL = "https://cool-wolverine-438.convex.site/care/start";

const MARK = [
  "M2 655C20 575 24 530 40 492 65 430 110 395 175 385 230 377 290 375 352 375 358 375 357 377 353 381 300 430 275 480 266 560 262 605 258 630 230 655 210 672 185 681 160 681H24C8 681-1 668 2 655Z",
  "M247 681C330 645 362 590 373 480 385 360 392 310 410 270 435 215 480 185 545 178L600 169C665 158 708 188 735 236 738 241 737 244 732 245 675 253 636 300 628 365L610 505C597 610 545 678 460 681Z",
  "M629 574C660 545 690 525 715 500 745 468 758 425 758 380V155C760 80 810 27 885 16L985 1C1008-2 1023 12 1023 32V320C1023 390 985 480 930 525 880 565 800 576 700 576H631Z",
];

export function Mark({ width }: { width?: number }) {
  return (
    <svg className="mark" width={width} viewBox="0 0 1024 690" aria-hidden="true">
      {MARK.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function GetArhbit({ children = "Get Arhbit" }: { children?: string }) {
  return (
    <a className="pill" href={APP_STORE_URL}>
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="wrap top">
      <Link className="home" href="/" aria-label="Arhbit home">
        <Mark width={34} />
        Arhbit
      </Link>
      <nav aria-label="Main">
        <Link href="/#shield">Shield</Link>
        <Link href="/#care">Counsellors</Link>
      </nav>
      <GetArhbit />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap foot">
      <p>
        &copy; {new Date().getFullYear()} Agnosys Health Inc. Arhbit is not a medical service and
        doesn&apos;t replace professional care.
      </p>
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/delete-account">Delete account</Link>
      <a href="mailto:clientservice@agnosyshealth.com?subject=Arhbit">Contact</a>
    </footer>
  );
}
