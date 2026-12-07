import type { CSSProperties } from "react";
import ContactForm from "./components/ContactForm";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Reveal from "./components/Reveal";
import Year from "./components/Year";
import { AGENTS, CATEGORIES, CONTACT, INDUSTRIES, ORBIT, type CategoryId } from "./data/agents";

const PLATFORM_STRIP = ["Dynamics 365", "Business Central", "Microsoft 365", "SharePoint", "Azure", "Qlik", "SQL databases"];

const STEPS = [
  ["Week one", "Discover", "We map the process, the data it touches and where an agent saves the most hours, then pick the right starting agent."],
  ["Build", "Customise", "Prompts, tools and guardrails are tuned to your terminology, approval rules and tone of voice."],
  ["Connect", "Integrate", "The agent plugs into Dynamics 365, Microsoft 365, SharePoint, your ERP or your own APIs, with access scoped per role."],
  ["Run", "Improve", "We monitor quality, measure the time saved and keep refining the agent as your business changes."],
];

type Vars = CSSProperties & Record<`--${string}`, string>;

function Chips({ items, period, offset }: { items: [string, CategoryId][]; period: number; offset: number }) {
  return items.map(([label], i) => {
    const a = (i / items.length) * Math.PI * 2 + offset;
    const style: Vars = {
      left: `${(50 + 50 * Math.sin(a)).toFixed(2)}%`,
      top: `${(50 - 50 * Math.cos(a)).toFixed(2)}%`,
      "--t": `${period}s`,
      "--fd": `${(i * 0.7).toFixed(1)}s`,
    };
    return (
      <div key={label} className="chip" style={style}>
        <span>
          <i />
          {label}
        </span>
      </div>
    );
  });
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${CONTACT.brand} home`}>
      <span className="mk" aria-hidden="true" />
      {CONTACT.brand}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <noscript>
        <style>{`.rv{opacity:1;translate:none}`}</style>
      </noscript>

      <header className="nav">
        <div className="wrap">
          <Brand />
          <nav className="links" aria-label="Main">
            <a href="#agents">Agents</a>
            <a href="#how">How we deliver</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn" href="#contact">
            Book a demo
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap">
          <div>
            <p className="kicker">AI automation and ready-made AI agents, tailored to your business</p>
            <h1>
              Meet your new <b>AI colleagues.</b>
            </h1>
            <p className="lede">
              Alpha Devs builds AI automation and AI agents that take on the repetitive work in sales, service, finance
              and operations, so your people can focus on the work only they can do.
            </p>
            <div className="ctas">
              <a className="btn b-white" href="#agents">
                Explore the agents →
              </a>
              <a className="btn b-ghost" href="#contact">
                Talk to our team
              </a>
            </div>
            <div className="facts">
              <div>
                <b>{AGENTS.length}</b>ready-made agents
              </div>
              <div>
                <b>{CATEGORIES.length}</b>business functions
              </div>
              <div>
                <b>{INDUSTRIES.length}</b>industries served
              </div>
            </div>
          </div>
          <div className="orbit" role="img" aria-label="A selection of Alpha Devs agents">
            <div className="ring" style={{ "--i": "0", "--t": "80s" } as Vars}>
              <Chips items={ORBIT.outer} period={80} offset={0.4} />
              <div className="pulse" style={{ left: 0, top: "50%" }} />
            </div>
            <div className="ring" style={{ "--i": "16%", "--t": "60s" } as Vars}>
              <Chips items={ORBIT.inner} period={60} offset={1.2} />
              <div className="pulse" style={{ left: "100%", top: "50%" }} />
            </div>
            <div className="core">
              <span className="mk" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Platforms we connect to">
        <div className="wrap">
          <p>Works inside the tools you already run</p>
          <ul>
            {PLATFORM_STRIP.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="portfolio" id="agents">
        <div className="wrap">
          <div className="head">
            <h2>
              The <span className="grad-t">Alpha Devs</span> agent portfolio
            </h2>
            <p>
              Every agent below is a proven starting point. We adapt it to your data, your systems and your rules, then run
              it with you.
            </p>
          </div>
          <Portfolio />
        </div>
      </section>

      <section className="sec" id="how">
        <div className="wrap">
          <h2>
            From first idea to a working <span className="grad-t">AI colleague</span>
          </h2>
          <p className="sub">
            We are a software house first, so every agent is engineered, integrated and supported like real software, not a
            demo.
          </p>
          <div className="steps">
            {STEPS.map(([when, title, text], i) => (
              <div key={title} className="step rv" style={{ "--d": `${i * 0.1}s` } as Vars}>
                <b>{when}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ind" id="industries">
        <div className="wrap">
          <div>
            <h2>
              Built for the way your <span className="grad-t">industry</span> works
            </h2>
            <p className="sub">
              The same agent behaves differently in a wholesaler and a hospital. We tailor each one to your sector&apos;s
              rules and vocabulary.
            </p>
          </div>
          <div className="pills rv">
            {INDUSTRIES.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="sec pricing" id="pricing">
        <div className="wrap">
          <div className="head">
            <h2>
              Simple, clear <span className="grad-t">packages</span>
            </h2>
            <p>One fixed price to get your AI agents and automation live. Not sure which fits? Pick one and we will help you decide.</p>
          </div>
          <Pricing />
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <div>
            <h2>
              Ready to hire your first <b>AI colleague?</b>
            </h2>
            <p className="sub">
              Tell us which agent caught your eye, or describe the process that eats your team&apos;s week. We will come back
              with a tailored demo.
            </p>
            <ul className="cinfo">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {CONTACT.city}
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
                <a href={CONTACT.website}>{CONTACT.website.replace("https://", "")}</a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <Brand />
          <nav aria-label="Footer">
            <a href="#agents">Agents</a>
            <a href="#how">How we deliver</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <span>
            © <Year /> {CONTACT.company} · {CONTACT.city}
          </span>
        </div>
      </footer>

      <Reveal />
    </>
  );
}
