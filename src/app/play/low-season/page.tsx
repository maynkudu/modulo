import type { Metadata } from "next";
import { LowSeasonDemo } from "@/components/low-season-demo";
import { getPreviewPath } from "@/lib/catalog";
import { lowSeason } from "@/lib/page-catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const pageMetadata = getComponentMetadata(lowSeason);
export const metadata: Metadata = {
  ...pageMetadata,
  title: lowSeason.title,
  alternates: { canonical: absoluteUrl(getPreviewPath(lowSeason.name)) },
  openGraph: {
    ...pageMetadata.openGraph,
    title: "Low Season | Modulo",
    url: absoluteUrl(getPreviewPath(lowSeason.name)),
  },
  twitter: { ...pageMetadata.twitter, title: "Low Season | Modulo" },
};

export default function PlayLowSeason() {
  return <LowSeasonDemo />;
}
