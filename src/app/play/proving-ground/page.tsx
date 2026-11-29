import type { Metadata } from "next";
import { ProvingGroundDemo } from "@/components/proving-ground-demo";
import { provingGround, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const gameMetadata = getComponentMetadata(provingGround);
export const metadata: Metadata = {
  ...gameMetadata,
  title: "Play Proving Ground",
  alternates: { canonical: absoluteUrl(getPreviewPath(provingGround.name)) },
  openGraph: { ...gameMetadata.openGraph, title: "Play Proving Ground | Modulo", url: absoluteUrl(getPreviewPath(provingGround.name)) },
  twitter: { ...gameMetadata.twitter, title: "Play Proving Ground | Modulo" },
};

export default function PlayProvingGround() {
  return <main><ProvingGroundDemo /></main>;
}
