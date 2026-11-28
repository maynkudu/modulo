import type { Metadata } from "next";
import { SpriteRacerDemo } from "@/components/sprite-racer-demo";
import { spriteRacer, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const gameMetadata = getComponentMetadata(spriteRacer);
export const metadata: Metadata = {
  ...gameMetadata,
  title: "Play Switchback",
  alternates: { canonical: absoluteUrl(getPreviewPath(spriteRacer.name)) },
  openGraph: { ...gameMetadata.openGraph, title: "Play Switchback | Modulo", url: absoluteUrl(getPreviewPath(spriteRacer.name)) },
  twitter: { ...gameMetadata.twitter, title: "Play Switchback | Modulo" },
};

export default function PlaySwitchback() {
  return <main><SpriteRacerDemo /></main>;
}
