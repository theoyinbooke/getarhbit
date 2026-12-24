import type { Metadata } from "next";
import { Lock, Moon } from "lucide-react";
import { CARE_START_URL, GetArhbit, Mark, SiteFooter, SiteHeader } from "@/components/Site";
import Breathing from "@/components/home/Breathing";
import Coach from "@/components/home/Coach";
import HeroBranch from "@/components/home/HeroBranch";
import { Days, type Vars } from "@/components/home/Leaves";
import Stem from "@/components/home/Stem";
import Today from "@/components/home/Today";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// How full each day of the month was, from none (0) to everything (4).
const MONTH = "3221033223332234421104432333322";
const FILL = [0, 38, 58, 78, 100];

const CLIENTS = [
  { name: "Ana", days: "1111111", back: "#F6B8A6", ink: "#5B1F10" },
  { name: "Ben", days: "1101011", back: "#C9DEF7", ink: "#163C66" },
  { name: "Joy", days: "111-111", back: "#BFE3CF", ink: "#14462C" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home-page">
        <Stem />

        <section className="hero">
          <div className="wrap">
            <div>
              <h1>
                Small steps. <br />
                Lasting habits.
              </h1>
              <GetArhbit />
            </div>
            <HeroBranch />
          </div>
        </section>

        <section id="habits">
          <Today />
        </section>

        <section id="month" className="centre" data-grow>
          <div className="wrap">
            <h2>See what holds.</h2>
            <div className="month" role="img" aria-label="A month of days, deeper where more was done">
              {[...MONTH].map((day, index) => (
                <i
                  key={index}
                  className={Number(day) > 2 ? "full" : undefined}
                  style={{ "--i": index, "--fill": `${FILL[Number(day)]}%` } as Vars}
                >
                  {index + 1}
                </i>
              ))}
            </div>
          </div>
        </section>

        <section id="partners" data-grow>
          <div className="wrap two">
            <div className="words">
              <h2>Someone beside you.</h2>
              <p className="sub">They see your days, never the sites.</p>
            </div>
            <div className="pair" aria-hidden="true">
              <div>T</div>
              <div>M</div>
              <p>Proud of you.</p>
            </div>
          </div>
        </section>

        <section id="shield" className="night">
          <div className="night-leaf">
            <Breathing />
            <h2>Let the urge pass.</h2>
            <p className="sub">Shield keeps the rest closed.</p>
            <div className="closed">
              <div>
                <Dial share={42}>
                  60<small>min</small>
                </Dial>
                Apps close at your limit
              </div>
              <div>
                <span className="address">
                  <b>
                    <Lock size={19} strokeWidth={2.2} aria-hidden="true" />
                  </b>
                  <i />
                  <i />
                </span>
                Sites stay blocked
              </div>
              <div>
                <Dial share={33.3} from={-22}>
                  <Moon size={38} aria-hidden="true" />
                </Dial>
                Nights stay quiet
              </div>
            </div>
            <p className="price">
              <b>7 days free.</b> Then $69.99 a year or $9.99 a month.
            </p>
            <GetArhbit>Try Shield</GetArhbit>
          </div>
        </section>

        <section id="coach" className="centre">
          <div className="wrap">
            <h2>Just ask.</h2>
            <Coach />
          </div>
        </section>

        <section id="care" data-grow>
          <div className="wrap two">
            <div className="clients">
              <h3>1 client needs you.</h3>
              {CLIENTS.map(({ name, days, back, ink }) => (
                <div key={name}>
                  <b style={{ background: back, color: ink }} aria-hidden="true">
                    {name[0]}
                  </b>
                  {name}
                  <Days days={days} color="var(--green)" />
                </div>
              ))}
            </div>
            <div className="words">
              <h2>For counsellors.</h2>
              <p className="sub">Know the week before you meet.</p>
              <div className="care-start">
                <a className="pill" href={CARE_START_URL}>
                  Start
                </a>
                $6 a client, each month
              </div>
            </div>
          </div>
        </section>

        <section className="end" data-grow>
          <div className="wrap">
            <Mark />
            <h2>Start with one.</h2>
            <GetArhbit />
            <p className="sub">On iPhone. Android is coming.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Dial({ share, from = 0, children }: { share: number; from?: number; children: React.ReactNode }) {
  return (
    <span className="dial">
      <svg viewBox="0 0 146 146" fill="none" strokeWidth="17" strokeLinecap="round" aria-hidden="true">
        <circle cx="73" cy="73" r="62" />
        <circle
          cx="73"
          cy="73"
          r="62"
          pathLength={100}
          strokeDasharray={`${share} 100`}
          transform={`rotate(${from - 90} 73 73)`}
        />
      </svg>
      <b>{children}</b>
    </span>
  );
}
