"use client";

import type { CSSProperties } from "react";
import { CURRENCY, PLANS } from "../data/plans";

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function Pricing() {
  const choose = (name: string) => {
    window.dispatchEvent(new CustomEvent("ad:plan", { detail: name }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="free rv">
        <span className="gift" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="8" width="18" height="4" rx="1" />
            <path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5" />
          </svg>
        </span>
        <p>
          <b>Every package includes a free website.</b> Designed, built and launched by our team alongside your agents.
        </p>
      </div>
      <div className="plans">
        {PLANS.map((p, i) => (
          <article
            key={p.id}
            className={`plan rv${p.popular ? " hot" : ""}`}
            style={{ "--d": `${i * 0.1}s` } as CSSProperties}
          >
            <div className="ph">
              <h3>{p.name}</h3>
              {p.popular && <span className="badge">Most popular</span>}
            </div>
            <p className="pitch">{p.pitch}</p>
            <p className="price">
              <small>{CURRENCY}</small>
              {p.price}
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check />
                  {f}
                </li>
              ))}
              <li className="gift-li">
                <Check />
                Free website included
              </li>
            </ul>
            <button className="btn" onClick={() => choose(p.name)}>
              Choose {p.name}
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
