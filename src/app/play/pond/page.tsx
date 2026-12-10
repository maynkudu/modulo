import type { Metadata } from "next";
import { PondDemo } from "@/components/pond-demo";
import { pond, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const portfolioMetadata = getComponentMetadata(pond);
export const metadata: Metadata = {
  ...portfolioMetadata,
  title: "Pond",
  alternates: { canonical: absoluteUrl(getPreviewPath(pond.name)) },
  openGraph: { ...portfolioMetadata.openGraph, title: "Pond | Modulo", url: absoluteUrl(getPreviewPath(pond.name)) },
  twitter: { ...portfolioMetadata.twitter, title: "Pond | Modulo" },
};

export default function PlayPond() {
  return <PondDemo />;
}
