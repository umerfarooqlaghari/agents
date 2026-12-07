"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Current year, read in the browser so the page can stay fully prerendered. */
export default function Year() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
