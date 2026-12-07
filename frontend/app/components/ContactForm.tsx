"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AGENTS, CONTACT } from "../data/agents";
import { CURRENCY, PLANS } from "../data/plans";
import {
  MAIL_APPS,
  appleDeviceStore,
  composeUrl,
  guessMailApp,
  openCompose,
  readMailChoice,
  saveMailChoice,
  subscribeMailChoice,
  type MailApp,
} from "../lib/mail";

/**
 * Demo request form. There is no backend yet, so submitting opens a new
 * message to CONTACT.email in the visitor's own mail app: Gmail, Outlook or
 * Apple Mail. The app is guessed from their email address (or device) and
 * remembered once they pick one.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [plan, setPlan] = useState("");
  const [agent, setAgent] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ kind: "error" | "sent"; body?: string; app?: string } | null>(null);
  const [copied, setCopied] = useState("Copy message");
  const nameRef = useRef<HTMLInputElement>(null);

  const saved = useSyncExternalStore(subscribeMailChoice, readMailChoice, () => null);
  const appleDevice = useSyncExternalStore(...appleDeviceStore);
  const via: MailApp = saved ?? guessMailApp(email, appleDevice);

  // "Request a demo" on an agent and "Choose" on a package fill in the form.
  useEffect(() => {
    const focusName = () => setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 500);
    const onDemo = (e: Event) => {
      setAgent((e as CustomEvent<string>).detail);
      focusName();
    };
    const onPlan = (e: Event) => {
      setPlan((e as CustomEvent<string>).detail);
      focusName();
    };
    window.addEventListener("ad:demo", onDemo);
    window.addEventListener("ad:plan", onPlan);
    return () => {
      window.removeEventListener("ad:demo", onDemo);
      window.removeEventListener("ad:plan", onPlan);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ kind: "error" });
      return;
    }
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Company: ${company.trim() || "-"}`,
      `Package: ${plan || "Not decided yet"}`,
      `Agent of interest: ${agent || "Not sure yet"}`,
      "",
      message.trim(),
    ].join("\n");
    const subject = `Demo request${plan ? ` (${plan})` : ""}: ${agent || "AI agents"}`;
    const appLabel = MAIL_APPS.find((m) => m.id === via)?.label ?? "your mail app";
    setStatus({ kind: "sent", body, app: appLabel });
    setCopied("Copy message");
    openCompose(via, composeUrl(via, CONTACT.email, subject, body, email));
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
          Package
          <select value={plan} onChange={(e) => setPlan(e.target.value)}>
            <option value="">Not decided yet</option>
            {PLANS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} ({CURRENCY}
                {p.price})
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Agent of interest
        <select value={agent} onChange={(e) => setAgent(e.target.value)}>
          <option value="">Not sure yet</option>
          {AGENTS.map((a) => (
            <option key={a.id}>{a.name}</option>
          ))}
        </select>
      </label>
      <label>
        What should the agent help with?
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. We receive 300 PDF orders a week by email and re-key them into Business Central."
        />
      </label>
      <fieldset className="via">
        <legend>Send with</legend>
        <div role="group" aria-label="Email app">
          {MAIL_APPS.map((m) => (
            <button key={m.id} type="button" aria-pressed={via === m.id} onClick={() => saveMailChoice(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
        {!saved && <small>Picked from your email address. Tap another to change it.</small>}
      </fieldset>
      <button className="btn" type="submit">
        Request a demo
      </button>
      <div className={`done${status ? " on" : ""}`} role="status">
        {status?.kind === "error" && "Please add your name and a valid work email."}
        {status?.kind === "sent" && (
          <>
            <div>
              Thanks, {name.trim()}. {status.app} should open with your request to {CONTACT.email} ready to send. If it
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
