"use client";

import { useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import {
  AGENTS,
  CATEGORIES,
  CATEGORY_NAME,
  CategoryIcon,
  PLATFORMS,
  type Agent,
  type CategoryId,
} from "../data/agents";

const FAV_KEY = "ad-fav";

/* Saved agents live in this browser only (localStorage, with an in-memory fallback). */
let memoryFav = "[]";
const favListeners = new Set<() => void>();
const readFav = () => {
  try {
    return localStorage.getItem(FAV_KEY) ?? "[]";
  } catch {
    return memoryFav;
  }
};
const writeFav = (value: string) => {
  memoryFav = value;
  try {
    localStorage.setItem(FAV_KEY, value);
  } catch {}
  favListeners.forEach((l) => l());
};
const subscribeFav = (cb: () => void) => {
  favListeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    favListeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};

function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  );
}

export default function Portfolio() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const favRaw = useSyncExternalStore(subscribeFav, readFav, () => "[]");
  const fav = useMemo(() => {
    try {
      return new Set(JSON.parse(favRaw) as string[]);
    } catch {
      return new Set<string>();
    }
  }, [favRaw]);
  const [current, setCurrent] = useState<Agent | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const toggleFav = (id: string) => {
    const next = new Set(fav);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeFav(JSON.stringify([...next]));
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AGENTS.filter(
      (a) =>
        (cat === "all" || a.category === cat) &&
        (platform === "all" || a.platform === platform) &&
        (!savedOnly || fav.has(a.id)) &&
        (!q ||
          `${a.name} ${a.description} ${a.platform} ${CATEGORY_NAME[a.category]}`
            .toLowerCase()
            .includes(q)),
    );
  }, [cat, query, platform, savedOnly, fav]);

  const reset = () => {
    setCat("all");
    setQuery("");
    setPlatform("all");
    setSavedOnly(false);
  };

  const open = (a: Agent) => {
    setCurrent(a);
    try {
      dialog.current?.showModal();
    } catch {
      dialog.current?.setAttribute("open", "");
    }
  };
  const close = () => dialog.current?.close();

  const requestDemo = () => {
    if (!current) return;
    window.dispatchEvent(new CustomEvent("ad:demo", { detail: current.name }));
    close();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="tools">
        <label className="search">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agents, e.g. invoice, email, SharePoint"
            aria-label="Search agents"
            autoComplete="off"
          />
        </label>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filter by platform">
          <option value="all">All platforms</option>
          {PLATFORMS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <button className="saved" aria-pressed={savedOnly} onClick={() => setSavedOnly((v) => !v)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
          Saved <span>{fav.size}</span>
        </button>
      </div>

      <div className="cats" role="group" aria-label="Filter by business function">
        <button className="cat" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
          All agents<small>{AGENTS.length}</small>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} className="cat" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.name}
            <small>{AGENTS.filter((a) => a.category === c.id).length}</small>
          </button>
        ))}
      </div>

      <p className="count" aria-live="polite">
        Showing {list.length} of {AGENTS.length} agents
      </p>

      <div className="grid">
        {list.length ? (
          list.map((a, i) => (
            <article
              key={a.id}
              className="card rv"
              style={{ "--d": `${(i % 6) * 0.06}s` } as CSSProperties}
              tabIndex={0}
              role="button"
              aria-label={`${a.name}, open details`}
              onClick={() => open(a)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  open(a);
                }
              }}
            >
              <div className="top">
                <span className="ico">
                  <CategoryIcon id={a.category} />
                </span>
                {CATEGORY_NAME[a.category]}
              </div>
              <button
                className="heart"
                aria-pressed={fav.has(a.id)}
                aria-label={`Save ${a.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFav(a.id);
                }}
              >
                <Heart />
              </button>
              <h3>{a.name}</h3>
              <p>{a.description}</p>
              <div className="foot">
                <span className="tag">{a.platform}</span>
                <span className="more">Details →</span>
              </div>
            </article>
          ))
        ) : (
          <div className="empty">
            <p>
              {savedOnly && !fav.size
                ? "You have not saved any agents yet. Tap the heart on a card to keep it here."
                : "No agents match those filters."}
            </p>
            <button className="btn" onClick={reset}>
              Show all agents
            </button>
          </div>
        )}
      </div>

      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="hg" x1="0" x2="1">
            <stop offset="0" stopColor="#F05027" />
            <stop offset="1" stopColor="#C514B4" />
          </linearGradient>
        </defs>
      </svg>

      <dialog
        ref={dialog}
        aria-labelledby="dlg-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <>
            <div className="dh">
              <button className="x" onClick={close} aria-label="Close">
                ×
              </button>
              <div className="ico">
                <CategoryIcon id={current.category} />
              </div>
              <h3 id="dlg-title">{current.name}</h3>
              <p>
                {CATEGORY_NAME[current.category]} · {current.platform}
              </p>
            </div>
            <div className="db">
              <p>{current.description}</p>
              <ul>
                <li>Tailored to your data, systems and approval rules</li>
                <li>Integrated with your existing platforms, access scoped per role</li>
                <li>Monitored and improved by the Alpha Devs team after go-live</li>
              </ul>
              <div className="row">
                <button className="btn p" onClick={requestDemo}>
                  Request a demo of this agent
                </button>
                <button className="btn s" onClick={() => toggleFav(current.id)}>
                  {fav.has(current.id) ? "Saved ♥" : "Save agent"}
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
