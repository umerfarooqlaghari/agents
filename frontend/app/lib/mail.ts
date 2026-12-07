export type MailApp = "gmail" | "outlook" | "apple";

export const MAIL_APPS: { id: MailApp; label: string }[] = [
  { id: "gmail", label: "Gmail" },
  { id: "outlook", label: "Outlook" },
  { id: "apple", label: "Apple Mail" },
];

const KEY = "ad-mail";
const listeners = new Set<() => void>();
let memory: MailApp | null = null;

/** The visitor's remembered choice, if they picked one before. */
export function readMailChoice(): MailApp | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "gmail" || v === "outlook" || v === "apple" ? v : memory;
  } catch {
    return memory;
  }
}

export function saveMailChoice(app: MailApp) {
  memory = app;
  try {
    localStorage.setItem(KEY, app);
  } catch {}
  listeners.forEach((l) => l());
}

export function subscribeMailChoice(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const noop = () => () => {};
/** For useSyncExternalStore: true on Mac, iPhone and iPad (false while prerendering). */
export const appleDeviceStore = [noop, () => /Mac|iPhone|iPad/.test(navigator.userAgent), () => false] as const;

const domainOf = (email: string) => email.trim().toLowerCase().split("@")[1] ?? "";

const isConsumerMicrosoft = (d: string) => /^(outlook|hotmail|live|msn)\./.test(d);

/** Best guess from the address they typed, then from their device. */
export function guessMailApp(email: string, appleDevice: boolean): MailApp {
  const d = domainOf(email);
  if (/^(gmail|googlemail)\.com$/.test(d)) return "gmail";
  if (isConsumerMicrosoft(d)) return "outlook";
  if (/^(icloud|me|mac)\.com$/.test(d)) return "apple";
  if (appleDevice) return "apple";
  return "gmail";
}

/** Compose URL for the chosen app, with recipient, subject and body filled in. */
export function composeUrl(app: MailApp, to: string, subject: string, body: string, senderEmail: string) {
  const e = encodeURIComponent;
  if (app === "gmail") {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${e(to)}&su=${e(subject)}&body=${e(body)}`;
  }
  if (app === "outlook") {
    // Personal Microsoft accounts use outlook.live.com; work and school accounts use outlook.office.com.
    const base = isConsumerMicrosoft(domainOf(senderEmail)) ? "https://outlook.live.com/mail/0" : "https://outlook.office.com/mail";
    return `${base}/deeplink/compose?to=${e(to)}&subject=${e(subject)}&body=${e(body)}`;
  }
  return `mailto:${to}?subject=${e(subject)}&body=${e(body)}`;
}

/** Opens web mail in a new tab and the desktop mail app via mailto. */
export function openCompose(app: MailApp, url: string) {
  if (app === "apple") {
    window.location.href = url;
    return;
  }
  const w = window.open(url, "_blank");
  if (w) w.opener = null;
  else window.location.href = url;
}
