"use client";

import { PondPortfolio } from "@/registry/pond/PondPortfolio";
import { siteUrl } from "@/lib/site";

export function PondDemo() {
  return <PondPortfolio siteUrl={siteUrl} />;
}
