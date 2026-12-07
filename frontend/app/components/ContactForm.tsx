"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AGENTS, CONTACT } from "../data/agents";

/**
 * Demo request form. There is no backend yet, so submitting opens the
 * visitor's email app with the request addressed to CONTACT.email.
 * Swap handleSubmit for a fetch() to your API when one exists.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [agent, setAgent] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ kind: "error" | "sent"; body?: string } | null>(null);
  const [copied, setCopied] = useState("Copy message");
  const nameRef = useRef<HTMLInputElement>(null);

  // A card's "Request a demo" button fills in the agent.
  useEffect(() => {
    const onDemo = (e: Event) => {
      setAgent((e as CustomEvent<string>).detail);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 500);
    };
    window.addEventListener("ad:demo", onDemo);
    return () => window.removeEventListener("ad:demo", onDemo);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ kind: "error" });
      return;
    }
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nCompany: ${company.trim() || "-"}\nAgent of interest: ${agent || "Not sure yet"}\n\n${message.trim()}`;
    setStatus({ kind: "sent", body });
    setCopied("Copy message");
    const subject = `Demo request: ${agent || "AI agents"}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="rv" noValidate onSubmit={handleSubmit}>
      <div className="two">
        <label>
          Name
          <input ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </label>
        <label>
          Work email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
      </div>
      <div className="two">
        <label>
          Company
          <input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
        </label>
        <label>
          Agent of interest
          <select value={agent} onChange={(e) => setAgent(e.target.value)}>
            <option value="">Not sure yet</option>
            {AGENTS.map((a) => (
              <option key={a.id}>{a.name}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        What should the agent help with?
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. We receive 300 PDF orders a week by email and re-key them into Business Central."
        />
      </label>
      <button className="btn" type="submit">
        Request a demo
      </button>
      <div className={`done${status ? " on" : ""}`} role="status">
        {status?.kind === "error" && "Please add your name and a valid work email."}
        {status?.kind === "sent" && (
          <>
            <div>
              Thanks, {name.trim()}. Your email app should open with the request ready to send to {CONTACT.email}. If it
              does not, copy the message below and email it to us.
            </div>
            <button
              type="button"
              className="btn"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(status.body ?? "")
                  .then(() => setCopied("Copied"), () => setCopied("Copy failed, please email us"))
              }
            >
              {copied}
            </button>
          </>
        )}
      </div>
    </form>
  );
}
