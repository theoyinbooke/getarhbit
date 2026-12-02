import Image from "next/image";
import {
  SiteHeader,
  SiteFooter,
  AppStoreButton,
  AndroidNote,
  CARE_START_URL,
} from "@/components/Site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Habits />
        <Insights />
        <Partners />
        <Coach />
        <Shield />
        <Care />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-14 md:grid-cols-[1.15fr_1fr] md:pb-28 md:pt-24">
      <div>
        <h1 className="font-display text-[52px] leading-[1.02] text-text sm:text-[68px] md:text-[80px]">
          Small steps.
          <br />
          Lasting habits.
        </h1>
        <p className="mt-7 max-w-[30rem] text-[19px] leading-[1.55] text-text-secondary">
          Arhbit helps you keep the habits you want and step back from the ones you don&apos;t,
          with someone in your corner who can see how it&apos;s going.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <AppStoreButton />
          <AndroidNote />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[420px]">
        <Phone
          src="/screens/01-habits.png"
          alt="The Habits screen in Arhbit, with a grid of check-ins for each habit"
          className="relative z-10 w-[72%]"
          priority
        />
        <Phone
          src="/screens/04-dark-appearance.png"
          alt="The same Habits screen in dark mode"
          className="absolute right-0 top-[12%] w-[62%] opacity-95"
        />
      </div>
    </section>
  );
}

function Habits() {
  return (
    <Band id="habits">
      <Split
        eyebrow="Habits"
        title="Every check-in leaves a mark."
        intro="Each habit gets its own grid. Tap once and today fills in. Over a few weeks the grid shows you what is working, without a lecture."
        image={{
          src: "/screens/02-habit-progress.png",
          alt: "A habit's progress page, with totals, a six-month grid and settings for Bounce Back, accountability and rest mode",
        }}
      >
        <Rows
          rows={[
            ["Build or reduce", "Track habits to do more of, and habits to do less of. Slips are logged plainly, not hidden."],
            ["Rest mode", "Pause a habit for illness or travel without losing your streak."],
            ["Bounce Back", "After a slip, a short plan to get going again."],
            ["Milestones", "Badges at 7, 30, 66 and 100 days, with a card you can share if you want to."],
            ["Widgets", "Check in from your home screen without opening the app."],
          ]}
        />
      </Split>
    </Band>
  );
}

function Insights() {
  return (
    <Band tone="paper">
      <Split
        reverse
        eyebrow="Insights"
        title="See the pattern, not just the streak."
        intro="Insights shows your consistency, the days of the week you do best and worst, and which streaks are still running. Each month ends with a Wrap: a short look back at what you did."
        image={{
          src: "/screens/03-insights.png",
          alt: "The Insights screen, with consistency, streaks, this week's chart and best and worst days",
        }}
      />
    </Band>
  );
}

function Partners() {
  return (
    <Band id="partners">
      <div className="grid gap-14 md:grid-cols-2">
        <SectionTitle
          eyebrow="Partners"
          title="Someone in your corner."
          intro="Add a friend, a mentor or a sponsor as your accountability partner. You choose which habits they follow."
        />
        <Rows
          rows={[
            ["Progress by email", "Your partner gets short progress reports, and a note when a habit slips."],
            ["Replies that reach you", "They can send encouragement back, and it lands in your inbox in the app."],
            ["Catch-up calls", "Connect Google or Microsoft Calendar and Arhbit can add a catch-up with your partner when a habit goes off track."],
            ["Sponsor a friend", "A partner can pay for someone's Shield from the partner page in Arhbit's emails."],
          ]}
        />
      </div>
    </Band>
  );
}

function Coach() {
  return (
    <Band tone="paper">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Coach · New in version 1.1</Eyebrow>
        <h2 className="font-display mt-4 text-[40px] leading-[1.08] text-text md:text-[54px]">
          A coach that asks before it acts.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[18px] leading-[1.6] text-text-secondary">
          Talk to Arhbit Coach about a hard week, a habit that isn&apos;t sticking or a plan for
          Monday. It reads your habit history, suggests a change, and makes it only when you say
          yes. You can see and remove anything it remembers about you.
        </p>
      </div>
    </Band>
  );
}

function Shield() {
  return (
    <section id="shield" className="scroll-mt-16 bg-text text-cream">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <Eyebrow onDark>Arhbit Shield · Android</Eyebrow>
            <h2 className="font-display mt-4 text-[40px] leading-[1.08] md:text-[54px]">
              For the habits that are harder to break.
            </h2>
            <p className="mt-6 max-w-md text-[18px] leading-[1.6] text-cream/75">
              Shield helps you step back from gambling, adult sites and the apps you choose. You turn
              it on yourself, on your own phone, and you can turn it off at any time.
            </p>
            <div className="mt-10 border-t border-cream/15 pt-6">
              <p className="text-[17px] text-cream">
                $9.99 a month or $69.99 a year, with a 7-day free trial.
              </p>
              <p className="mt-2 text-[15px] text-cream/60">
                Billed through Google Play. Coming to Google Play; now in closed testing.
              </p>
            </div>
          </div>
          <Rows
            onDark
            rows={[
              ["Monitor", "Tracks your time in the categories you pick, and the sites your phone looks up in them. Android shows a notification while it runs."],
              ["Guard", "Blocks sites in those categories on your phone."],
              ["Urge SOS", "A few minutes of help when an urge hits, and a record of the ones you rode out."],
              ["Counts, not sites", "Your partner sees the category, how many times and when. Never which sites or apps."],
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function Care() {
  return (
    <Band id="care">
      <div className="grid gap-14 md:grid-cols-2">
        <SectionTitle
          eyebrow="Arhbit Care"
          title="For counsellors and recovery coaches."
          intro="Give your clients Shield, and see how they are doing between sessions."
        />
        <div>
          <Rows
            rows={[
              ["What you see", "Counts, times and how much of each day was covered. Never the sites a client visited."],
              ["How clients join", "You send a code from your dashboard. Clients join in the app and can leave at any time."],
              ["Price", "$6 per client per month, billed by Stripe. Your bill follows the number of active clients."],
            ]}
          />
          <a
            href={CARE_START_URL}
            className="mt-8 inline-flex h-12 items-center rounded-xl border border-text px-5 text-[16px] font-medium text-text hover:bg-text hover:text-cream"
          >
            Set up Arhbit Care
          </a>
        </div>
      </div>
    </Band>
  );
}

function Closing() {
  return (
    <section className="border-t border-divider">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-24 md:flex-row md:items-end md:justify-between md:py-28">
        <h2 className="font-display text-[44px] leading-[1.05] text-text md:text-[60px]">
          Start with one habit.
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <AppStoreButton />
          <AndroidNote />
        </div>
      </div>
    </section>
  );
}

/* Building blocks */

function Band({
  id,
  tone = "cream",
  children,
}: {
  id?: string;
  tone?: "cream" | "paper";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 border-t border-divider ${tone === "paper" ? "bg-paper" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">{children}</div>
    </section>
  );
}

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <div className={`text-[14px] font-medium ${onDark ? "text-lavender-light" : "text-lavender-ink"}`}>
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-4 text-[40px] leading-[1.08] text-text md:text-[54px]">{title}</h2>
      <p className="mt-6 max-w-md text-[18px] leading-[1.6] text-text-secondary">{intro}</p>
    </div>
  );
}

function Split({
  eyebrow,
  title,
  intro,
  image,
  reverse = false,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  reverse?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
      <div className={reverse ? "md:order-2" : ""}>
        <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
        {children && <div className="mt-10">{children}</div>}
      </div>
      <div className={`mx-auto w-full max-w-[320px] ${reverse ? "md:order-1" : ""}`}>
        <Phone src={image.src} alt={image.alt} className="w-full" />
      </div>
    </div>
  );
}

function Rows({ rows, onDark = false }: { rows: [string, string][]; onDark?: boolean }) {
  return (
    <dl className={`border-t ${onDark ? "border-cream/15" : "border-divider"}`}>
      {rows.map(([term, detail]) => (
        <div
          key={term}
          className={`grid gap-1 border-b py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 ${
            onDark ? "border-cream/15" : "border-divider"
          }`}
        >
          <dt className={`text-[16px] font-medium ${onDark ? "text-cream" : "text-text"}`}>{term}</dt>
          <dd className={`text-[16px] leading-[1.6] ${onDark ? "text-cream/70" : "text-text-secondary"}`}>
            {detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Phone({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[2.4rem] bg-white shadow-[0_40px_80px_-40px_rgba(38,34,31,0.45)] ring-1 ring-black/5 ${className}`}
    >
      <Image src={src} alt={alt} width={780} height={1695} priority={priority} className="h-auto w-full" />
    </div>
  );
}
