"use client";

import Portfolio from "@/registry/pocket/client";

export function PocketDemo({ path = "" }: { path?: string }) {
  return <Portfolio base="/play/pocket" initial={path} />;
}
