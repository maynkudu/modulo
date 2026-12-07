import type { Metadata } from "next";
import { HarmoniumFullView } from "@/components/harmonium-full-view";
import { harmonium } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const instrumentMetadata = getComponentMetadata(harmonium);
export const metadata: Metadata = {
  ...instrumentMetadata,
  title: "Play Harmonium",
  alternates: { canonical: absoluteUrl("/play/harmonium") },
  openGraph: { ...instrumentMetadata.openGraph, title: "Play Harmonium | Modulo", url: absoluteUrl("/play/harmonium") },
  twitter: { ...instrumentMetadata.twitter, title: "Play Harmonium | Modulo" },
};

export default function PlayHarmonium() {
  return <main><HarmoniumFullView /></main>;
}
